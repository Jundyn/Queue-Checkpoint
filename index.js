// 1. Queue Implementations in JS
// 1A. Array-based Queue (Fixed Size)

class ArrayQueue {
    constructor(capacity) {
        this.capacity = capacity;
        this.queue = new Array(capacity);
        this.front = 0;
        this.rear = -1;
        this.size = 0;
    }

    isEmpty() {
        return this.size === 0;
    }

    isFull() {
        return this.size === this.capacity;
    }

    enqueue(element) {
        if (this.isFull()) {
            throw new Error("Queue is full");
        }
        this.rear = (this.rear + 1) % this.capacity;
        this.queue[this.rear] = element;
        this.size++;
    }

    dequeue() {
        if (this.isEmpty()) {
            throw new Error("Queue is empty");
        }
        const element = this.queue[this.front];
        this.front = (this.front + 1) % this.capacity;
        this.size--;
        return element;
    }

    peek() {
        if (this.isEmpty()) {
            throw new Error("Queue is empty");
        }
        return this.queue[this.front];
    }
}

// 1B. Linked List-based Queue
class Node {
    constructor(value) {
        this.value = value;
        this.next = null;
    }
}

class LinkedListQueue {
    constructor() {
        this.front = null;
        this.rear = null;
    }

    isEmpty() {
        return this.front === null;
    }

    enqueue(element) {
        const newNode = new Node(element);
        if (this.rear) {
            this.rear.next = newNode;
        }
        this.rear = newNode;
        if (!this.front) {
            this.front = newNode;
        }
    }

    dequeue() {
        if (this.isEmpty()) {
            throw new Error("Queue is empty");
        }
        const element = this.front.value;
        this.front = this.front.next;
        if (!this.front) {
            this.rear = null;
        }
        return element;
    }

    peek() {
        if (this.isEmpty()) {
            throw new Error("Queue is empty");
        }
        return this.front.value;
    }
}

// 2. Priority Queue Implementations
// 2A. Min-Heap Priority Queue

class MinHeapPriorityQueue {
    constructor() {
        this.heap = [];
    }

    isEmpty() {
        return this.heap.length === 0;
    }

    peekMin() {
        if (this.isEmpty()) throw new Error("Priority queue is empty");
        return this.heap[0];
    }

    insert(element) {
        this.heap.push(element);
        this._heapifyUp(this.heap.length - 1);
    }

    extractMin() {
        if (this.isEmpty()) throw new Error("Priority queue is empty");
        const min = this.heap[0];
        const last = this.heap.pop();
        if (this.heap.length > 0) {
            this.heap[0] = last;
            this._heapifyDown(0);
        }
        return min;
    }

    _heapifyUp(index) {
        const parent = Math.floor((index - 1) / 2);
        if (index > 0 && this.heap[index] < this.heap[parent]) {
            [this.heap[index], this.heap[parent]] = [this.heap[parent], this.heap[index]];
            this._heapifyUp(parent);
        }
    }

    _heapifyDown(index) {
        let smallest = index;
        const left = 2 * index + 1;
        const right = 2 * index + 2;
        if (left < this.heap.length && this.heap[left] < this.heap[smallest]) smallest = left;
        if (right < this.heap.length && this.heap[right] < this.heap[smallest]) smallest = right;
        if (smallest !== index) {
            [this.heap[index], this.heap[smallest]] = [this.heap[smallest], this.heap[index]];
            this._heapifyDown(smallest);
        }
    }
}

// 2B. Ordered Array Priority Queue
class OrderedArrayPriorityQueue {
    constructor() {
        this.queue = [];
    }

    isEmpty() {
        return this.queue.length === 0;
    }

    peekMin() {
        if (this.isEmpty()) throw new Error("Priority queue is empty");
        return this.queue[0];
    }

    insert(element) {
        let i = 0;
        while (i < this.queue.length && this.queue[i] <= element) i++;
        this.queue.splice(i, 0, element); // insert at position i
    }

    extractMin() {
        if (this.isEmpty()) throw new Error("Priority queue is empty");
        return this.queue.shift();
    }
}

// Test Suite
function testQueues() {
    console.log("=== Testing Array-based Queue ===");
    const aq = new ArrayQueue(3);
    try { aq.dequeue(); } catch(e) { console.log("Dequeue from empty:", e.message); }
    
    aq.enqueue(10);
    aq.enqueue(20);
    aq.enqueue(30);
    console.log("Peek:", aq.peek()); // 10
    try { aq.enqueue(40); } catch(e) { console.log("Enqueue to full:", e.message); }
    
    console.log("Dequeue:", aq.dequeue()); // 10
    console.log("Dequeue:", aq.dequeue()); // 20
    console.log("Dequeue:", aq.dequeue()); // 30
    console.log("IsEmpty:", aq.isEmpty()); // true

    console.log("\n=== Testing Linked List-based Queue ===");
    const llq = new LinkedListQueue();
    try { llq.dequeue(); } catch(e) { console.log("Dequeue from empty:", e.message); }

    llq.enqueue(100);
    llq.enqueue(200);
    console.log("Peek:", llq.peek()); // 100
    console.log("Dequeue:", llq.dequeue()); // 100
    console.log("Dequeue:", llq.dequeue()); // 200
    console.log("IsEmpty:", llq.isEmpty()); // true
}

function testPriorityQueues() {
    console.log("\n=== Testing Min-Heap Priority Queue ===");
    const mhpq = new MinHeapPriorityQueue();
    try { mhpq.extractMin(); } catch(e) { console.log("ExtractMin from empty:", e.message); }

    mhpq.insert(50);
    mhpq.insert(20);
    mhpq.insert(30);
    console.log("PeekMin:", mhpq.peekMin()); // 20
    console.log("ExtractMin:", mhpq.extractMin()); // 20
    console.log("ExtractMin:", mhpq.extractMin()); // 30
    console.log("ExtractMin:", mhpq.extractMin()); // 50
    console.log("IsEmpty:", mhpq.isEmpty()); // true

    console.log("\n=== Testing Ordered Array Priority Queue ===");
    const oapq = new OrderedArrayPriorityQueue();
    try { oapq.extractMin(); } catch(e) { console.log("ExtractMin from empty:", e.message); }

    oapq.insert(40);
    oapq.insert(10);
    oapq.insert(30);
    console.log("PeekMin:", oapq.peekMin()); // 10
    console.log("ExtractMin:", oapq.extractMin()); // 10
    console.log("ExtractMin:", oapq.extractMin()); // 30
    console.log("ExtractMin:", oapq.extractMin()); // 40
    console.log("IsEmpty:", oapq.isEmpty()); // true
}

// Run tests
testQueues();
testPriorityQueues();
