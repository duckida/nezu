<script lang="ts">
	import DrawingPad from "#lib/ui/DrawingPad.svelte";
	import PenToolbar from "#lib/ui/PenToolbar.svelte";
	import Sidebar from "#lib/ui/Sidebar.svelte";
	import WritingPad from "#lib/ui/WritingPad.svelte";
	import ZStack from "#lib/ui/ZStack.svelte";

	let penActive = $state(false);

	function handleWindowPointerDown(event: PointerEvent) {
		if (event.pointerType == "pen") {
			penActive = true;
		} else {
			penActive = false;
		}
	}

	function handleWindowPointerEnd() {
		penActive = false;
	}

	let color = $state('#000000');
    let thickness = $state(6);
</script>

<style>
    .main-panel {
        display:flex;
    }
</style>

<svelte:window
	onpointerdown={handleWindowPointerDown}
	onpointerup={handleWindowPointerEnd}
	onpointercancel={handleWindowPointerEnd}
/>

<div class="main-panel">
<Sidebar/>
    <ZStack>
        <WritingPad/>
        <DrawingPad {penActive} {color} {thickness}/>
        <PenToolbar bind:color bind:thickness />
    </ZStack>
</div>
