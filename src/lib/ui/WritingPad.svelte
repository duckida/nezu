<script lang="ts">
    import "./writing-styles.css";

    import { Color } from '@tiptap/extension-text-style'
    import { ListItem, TaskItem, TaskList } from '@tiptap/extension-list'
    import { TextStyle } from '@tiptap/extension-text-style'
    import StarterKit from "@tiptap/starter-kit";
    import { Editor } from "@tiptap/core";
    import { onMount } from "svelte";

    // oxlint-disable-next-line
    let element;
    let editor;

    onMount(() => {
      editor = new Editor({
        element: element,
        extensions: [
          Color.configure({ types: [TextStyle.name, ListItem.name] }),
          TextStyle.configure({ types: [ListItem.name] }),
          StarterKit,
          TaskItem.configure({ nested: true }),
          TaskList,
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
          // force re-render so `editor.isActive` works as expected
          // oxlint-disable-next-line no-self-assign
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
    :global(h1) {
        font-family: 'LINE Seed JP', sans-serif;
        font-weight: 700;
        font-size: 36px;
    }
    :global(h2) {
        font-family: 'LINE Seed JP', sans-serif;
        font-weight: 500;
        font-size: 20px;
    }
    :global(p) {
        font-family: 'LINE Seed JP', sans-serif;
    }

    .app {
        height: 100%;
    }
</style>

<div style="position: relative; display: flex; flex-direction: column;" class="app">
  <div bind:this={element} style="flex: 1;"></div>
</div>
