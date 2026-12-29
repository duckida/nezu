<script lang="ts">
   	import { page } from '$app/state';
	import { onMount } from 'svelte';
	import DrawingPad from "#lib/ui/DrawingPad.svelte";
	import PageHeader from "#lib/ui/PageHeader.svelte";
	import PenToolbar from "#lib/ui/PenToolbar.svelte";
	import Sidebar from "#lib/ui/Sidebar.svelte";
	import WritingPad from "#lib/ui/WritingPad.svelte";
	import ZStack from "#lib/ui/ZStack.svelte";
	import { writeDocument, readDocument } from '#lib/utility/indexedDb.ts'
	import type Page from '#lib/types/page.ts'


	let pageContent: Page = $state({
	    pageId: "0",
	    title: "title",
        writingContent: "",
        drawingContent: "",
        emoji: "📝",
        subject: "",
        dateCreated: new Date("2000-01-01"),
        dateModified: new Date()
	})

	let writingPad = $state.raw();
    let drawingPad;

	let penActive = $state(false);
	let penDown = false;

	// toolbar variables
	let settingsModalOpen = $state(false);
	let color = $state('#000000');
    let thickness = $state(6);
    let mode = $state("pen");


	function handleWindowPointerMove(event: PointerEvent) { // on hover
		if (event.pointerType === "pen") { // if it's a pen
			penActive = true;
			event.preventDefault();
		}
	}

	function handleWindowPointerDown(event: PointerEvent) {
		if (event.pointerType === "pen") {
			penActive = true;
			penDown = true;
		} else if (!penDown) {
			penActive = false;
		}
	}

	function handleWindowPointerEnd(event: PointerEvent) {
	  if (event.pointerType === "pen") { penDown = false; }
	}

    function undo() {
      drawingPad?.undo();
    }

    function handleToolbarPointerDown(event: PointerEvent) {
    	penActive = false;
    	event.stopPropagation();
    	// Do not call event.preventDefault() here.
    }

   	onMount(async () => {
      pageContent.pageId = page.params.id; // get the url slug like pages/1123 and make that pageId
      console.log(page.params.id);
      const doc = await readDocument(pageContent.pageId);
      if (doc) {
        pageContent = doc;
        drawingPad.setContent(pageContent.drawingContent);
        writingPad.commands.setContent(pageContent.writingContent);
        // TODO: make sure you push the content to the writing pad
      }
	});

    async function save() {
      const pageToSave: Page = {
        ...$state.snapshot(pageContent), // everything we have so far
    	writingContent: writingPad.getJSON(), // add the latest writingPad content
    	drawingContent: $state.snapshot(drawingPad.getJSON()), // & drawing content
    	dateModified: new Date() // and timestamp
      };
      console.log(pageToSave);

      const writeRequest = await writeDocument(pageToSave);
    }
</script>

<style>
    .main-panel {
        display:flex;
        overflow-y: auto;
        height: 100dvh;
        align-items: flex-start;
    }
    .page {
        display:flex;
        flex-direction: column;
        flex: 1;
        min-width: 0;
        min-height: 100dvh;
    }
    .drawing-pad-layer {
        position: relative;
    }
    .writing-pad-layer {
        min-height: 100%;
        display: flex;
        flex-direction: column;
    }
    .writing-pad-layer > :global(*) { /* tell all the children of writing pad, even in different files */
        flex: 1;
    }

    .toolbar-layer {
        pointer-events: none; /* ignore pointer events in the layer */
    }
    .toolbar-layer > :global(*) { /* but don't ignore them on things in the layer */
        pointer-events:auto
    }
</style>

<svelte:window
	onpointerdown={handleWindowPointerDown}
	onpointermove={handleWindowPointerMove}
	onpointerup={handleWindowPointerEnd}
	onpointercancel={handleWindowPointerEnd}
/>

<div class="main-panel">
<Sidebar/>
    <div class="page">
        <PageHeader {save} bind:title={pageContent.title}/>
        <ZStack>
            <div class="writing-pad-layer"><WritingPad bind:editor={writingPad} /></div>
            <div class="drawing-pad-layer"><DrawingPad {penActive} {color} {thickness} {mode} bind:this={drawingPad} /></div>
            <div class="toolbar-layer" onpointerdown={handleToolbarPointerDown}>
                <PenToolbar bind:settingsModalOpen bind:color bind:thickness bind:mode {undo}/>
            </div>
        </ZStack>
    </div>
</div>
