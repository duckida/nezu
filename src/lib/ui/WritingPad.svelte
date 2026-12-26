<script lang="ts">
    import "./writing-styles.css";

    import { Color } from '@tiptap/extension-text-style'
    import { ListItem, TaskItem, TaskList } from '@tiptap/extension-list'
    import { TextStyle } from '@tiptap/extension-text-style'
    import StarterKit from "@tiptap/starter-kit";
    import { Editor } from "@tiptap/core";
    import { onMount } from "svelte";
    import BubbleMenu from '@tiptap/extension-bubble-menu';
    import Icon from "@iconify/svelte";
    import { offset } from '@floating-ui/dom';
    import { DragHandle } from '@tiptap/extension-drag-handle'

    import '@fontsource/line-seed-jp/700.css';

    let { editor = $bindable() } = $props()

    let element: HTMLElement;
    // let editor = $state<Editor|null>(null);
    let bubbleMenu: HTMLElement;
    let dragHandle: HTMLElement;

    onMount(() => {
      editor = new Editor({
        element: element,
        extensions: [
          Color.configure({ types: [TextStyle.name, ListItem.name] }),
          TextStyle.configure({ types: [ListItem.name] }),
          StarterKit,
          TaskItem.configure({ nested: true }),
          TaskList,
          DragHandle.configure(
            {render: () => dragHandle,
              nested: {edgeDetection: "none"},
              computePositionConfig: {
                  placement: 'left-start',
                  middleware: [offset(10)],
                },
            }),
          BubbleMenu.configure({
            element: bubbleMenu,
          }),
        ],
        content: `
              <h2>
                Hi there,
              </h2>
              <p>
                this is a <em>basic</em> example of <strong>Tiptap</strong>.
              </p>
              <ul>
                <li>
                  That’s a bullet list with one
                </li>
                <li>
                  or two list items.
                </li>
              </ul>
              <pre><code class="language-css">
              .nezu {
    display: everything;
  }
  </code></pre>
              <blockquote>
                Everyone loses it at some point
                <br />
                — Julia's Law
              </blockquote>
            `,
        onTransaction: () => {
          editor = editor;
        },
      });
    });
</script>

<style>
    button.active {
      background: black;
      color: white;
    }

    .app {
        height: 100%;
        margin:5px;
    }

    .bubble-menu {
      position: absolute;
      top: 0;
      left: 0;
      z-index: 10;
      visibility: hidden;
      background-color: #fcfcfc;
      border-radius: 10px;
      outline: 1px #E8E8E8 solid;
      box-shadow: 0px 0px 8px 1px #E8E8E8;
      padding: 10px;
      display:flex;
      flex-direction: row;
      gap: 5px;
    }
    :global(.bubble-icon) {
        height:20px;
        width:20px;
        color: #555555;
    }

    :global(.drag-handle) {
        border-radius: 5px;
        width:20px;
        height: 1.7em;
        display:flex;
        align-items: center;
        cursor: grab;
    }

    :global(.drag-handle:hover) {
        background-color:#E8E8E866;
        transition: 0.2s;
    }
</style>


<div bind:this={bubbleMenu} class="bubble-menu">
  {#if editor}
      <!-- BIU -->
      <Icon icon="mingcute:bold-line" class="bubble-icon" onclick={(event) => {event.preventDefault(); editor.chain().focus().toggleBold().run()}}/>
      <Icon icon="mingcute:italic-line" class="bubble-icon" onclick={(event) => {event.preventDefault(); editor.chain().focus().toggleItalic().run()}}/>

      <!-- H1234 -->
      {#each [1,2,3,4] as const as level}
        <Icon icon="mingcute:heading-{level}-line" class="bubble-icon" onclick={(event) => {event.preventDefault(); editor.chain().focus().toggleHeading({ level: level }).run()}}/>
      {/each}
  {/if}
</div>

<div bind:this={dragHandle} class="drag-handle">
  <Icon icon="mingcute:dots-fill" class="bubble-icon" />
</div>

<div style="position: relative; display: flex; flex-direction: column;" class="app">
  <div bind:this={element} style="flex: 1;"></div>
</div>
