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
	import Message from '#lib/ui/Message.svelte';
	import type PenSettings from '#lib/types/penSettings.ts';


	let pageContent: Page = $state({
	    pageId: "0",
	    title: "title",
        textContent: "",
        drawingContent: [],
        emoji: "📝",
        subject: "",
        dateCreated: new Date("2000-01-01"),
        dateModified: new Date()
	})

	let writingPad = $state.raw();
    let drawingPad;

	let penActive = $state(false);
	let penDown = false;

	let message = $state("");
	let messageShowing = $state(false);

	// toolbar variables
	let settingsModalOpen = $state(false);

	let currentPenSettings = $state<PenSettings>({
	  color: '#000000',
	  thickness: 3
	})

    let mode = $state("pen");

    // action handling
    function handleWindowKeyDown(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && (event.key.toLowerCase() === "s")) {
        event.preventDefault()
        if (!event.repeat) {save()};

      }
    }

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

	function handleToolbarPointerDown(event: PointerEvent) {
    	penActive = false;
    	event.stopPropagation();
    	// Do not call event.preventDefault() here.
    }

    function undo() {
      drawingPad?.undo();
    }

   	onMount(async () => {
      pageContent.pageId = page.params.id; // get the url slug like pages/1123 and make that pageId
      console.log(page.params.id);
      const doc = await readDocument(pageContent.pageId);
      if (doc) {
        pageContent = doc;
        drawingPad.setContent(pageContent.drawingContent);
        writingPad.commands.setContent(pageContent.textContent);
        // TODO: make sure you push the content to the writing pad
      }
	});

    async function save() {
      message = "Saved";
      messageShowing = true;
      const pageToSave: Page = {
        ...$state.snapshot(pageContent), // everything we have so far
    	textContent: writingPad.getJSON(), // add the latest writingPad content
    	drawingContent: $state.snapshot(drawingPad.getJSON()), // & drawing content
    	dateModified: new Date() // and timestamp
      };
      console.log(pageToSave);

      const writeRequest = await writeDocument(pageToSave);
      message = "";
      messageShowing = false;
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
    .message {
        position: absolute;
        top: 5%;
        right: 50%;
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
	onkeydown={handleWindowKeyDown}
/>

<div class="main-panel">
<Sidebar/>
    <div class="page">
        {#if messageShowing}
            <div class="message"><Message bind:message/></div>
        {/if}
        <PageHeader {save} bind:title={pageContent.title}/>
        <ZStack>
            <div class="writing-pad-layer"><WritingPad bind:editor={writingPad} /></div>
            <div class="drawing-pad-layer"><DrawingPad {penActive} {currentPenSettings} {mode} bind:this={drawingPad} /></div>
            <div class="toolbar-layer" onpointerdown={handleToolbarPointerDown}>
                <PenToolbar bind:settingsModalOpen bind:currentPenSettings bind:mode {undo}/>
            </div>
        </ZStack>
    </div>
</div>
