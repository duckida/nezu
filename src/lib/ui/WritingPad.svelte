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

    let element: HTMLElement;
    let editor = $state<Editor|null>(null);
    let bubbleMenu: HTMLElement;

    onMount(() => {
      editor = new Editor({
        element: element,
        extensions: [
          Color.configure({ types: [TextStyle.name, ListItem.name] }),
          TextStyle.configure({ types: [ListItem.name] }),
          StarterKit,
          TaskItem.configure({ nested: true }),
          TaskList,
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

<div style="position: relative; display: flex; flex-direction: column;" class="app">
  <div bind:this={element} style="flex: 1;"></div>
</div>
