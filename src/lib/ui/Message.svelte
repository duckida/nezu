<script>
    let {message = $bindable()}= $props();
</script>

<style>
    .messagebox {
        background-color: #fcfcfc;
        border-radius: 10px;
        outline: 1px #E8E8E8 solid;
        text-align: center;
        padding: 5px;
        height: 20px;
        align-items: center;
        display:flex;
        transition: 0.3s;
    }
</style>

<div class="messagebox">
    <p>{message}</p>
</div>
