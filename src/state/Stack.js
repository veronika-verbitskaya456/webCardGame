export class Stack {
  constructor(items = []) {
    this.stack = items;
  }

  push(item) {
    this.stack.push(item);
  }

  pop() {
    if (this.isEmpty()) {
      return 'Stack is null';
    }
    return this.stack.pop();
  }

  isEmpty() {
    return this.stack.length === 0;
  }

  getItems() {
    return [...this.stack];
  }

  replaceAll(newItems) {
    while (!this.isEmpty()) {
      this.pop();
    }
    newItems.forEach((item) => this.push(item));
  }

  moveItem(fromIndex, toIndex) {
    const items = this.getItems();
    const [moved] = items.splice(fromIndex, 1);
    items.splice(toIndex, 0, moved);
    this.replaceAll(items);
  }
}

export const state = {
  stack: new Stack(['Rock', 'Paper', 'Scissors']),
};