<script lang="ts">
	import DrawingPad from "#lib/ui/DrawingPad.svelte";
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
</script>

<style>
</style>

<svelte:window
	onpointerdown={handleWindowPointerDown}
	onpointerup={handleWindowPointerEnd}
	onpointercancel={handleWindowPointerEnd}
/>

<ZStack>
    <WritingPad/>
    <DrawingPad {penActive}/>
</ZStack>
