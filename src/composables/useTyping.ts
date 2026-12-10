import { onBeforeUnmount, onMounted, ref } from "vue";

/** Efeito de máquina de escrever que alterna entre as palavras. */
export function useTyping(words: string[]) {
  const text = ref("");
  let index = 0;
  let deleting = false;
  let timer = 0;

  const tick = () => {
    const word = words[index % words.length];
    const done = !deleting && text.value === word;
    const empty = deleting && text.value === "";

    if (done) deleting = true;
    else if (empty) {
      deleting = false;
      index++;
    } else {
      text.value = deleting ? word.slice(0, text.value.length - 1) : word.slice(0, text.value.length + 1);
    }

    const delay = done ? 1800 : empty ? 300 : deleting ? 35 : 70;
    timer = window.setTimeout(tick, delay);
  };

  onMounted(tick);
  onBeforeUnmount(() => clearTimeout(timer));

  return text;
}
