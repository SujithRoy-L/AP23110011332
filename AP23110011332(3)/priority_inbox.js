const WEIGHTS = {
  Placement: 3,
  Result: 2,
  Event: 1,
};

class PriorityNotificationHeap {
  constructor(maxSize = 10) {
    this.heap = [];
    this.maxSize = maxSize;
  }
  compare(a, b) {
    const weightA = WEIGHTS[a.Type] || 0;
    const weightB = WEIGHTS[b.Type] || 0;

    if (weightA !== weightB) {
      return weightA - weightB;
    }

    const timeA = new Date(a.Timestamp).getTime();
    const timeB = new Date(b.Timestamp).getTime();
    return timeA - timeB;
  }

  getLeftChildIndex(parentIndex) {
    return 2 * parentIndex + 1;
  }
  getRightChildIndex(parentIndex) {
    return 2 * parentIndex + 2;
  }
  getParentIndex(childIndex) {
    return Math.floor((childIndex - 1) / 2);
  }

  swap(index1, index2) {
    [this.heap[index1], this.heap[index2]] = [
      this.heap[index2],
      this.heap[index1],
    ];
  }

  insert(notification) {
    if (this.heap.length < this.maxSize) {
      this.heap.push(notification);
      this.heapifyUp();
    } else {
      if (this.compare(notification, this.heap[0]) > 0) {
        this.heap[0] = notification;
        this.heapifyDown();
      }
    }
  }

  heapifyUp() {
    let index = this.heap.length - 1;
    while (
      this.getParentIndex(index) >= 0 &&
      this.compare(this.heap[this.getParentIndex(index)], this.heap[index]) > 0
    ) {
      this.swap(this.getParentIndex(index), index);
      index = this.getParentIndex(index);
    }
  }

  heapifyDown() {
    let index = 0;
    while (this.getLeftChildIndex(index) < this.heap.length) {
      let smallerChildIndex = this.getLeftChildIndex(index);
      if (
        this.getRightChildIndex(index) < this.heap.length &&
        this.compare(
          this.heap[this.getRightChildIndex(index)],
          this.heap[smallerChildIndex],
        ) < 0
      ) {
        smallerChildIndex = this.getRightChildIndex(index);
      }

      if (this.compare(this.heap[index], this.heap[smallerChildIndex]) <= 0) {
        break;
      } else {
        this.swap(index, smallerChildIndex);
      }
      index = smallerChildIndex;
    }
  }

  getTopNotifications() {
    return [...this.heap].sort((a, b) => this.compare(b, a));
  }
}

export default PriorityNotificationHeap;
