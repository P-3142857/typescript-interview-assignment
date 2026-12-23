export function merge(
  collection_1: number[],
  collection_2: number[],
  collection_3: number[],
): number[] {
  let out: number[] = [];
  let ptr1 = 0;
  const size1 = collection_1.length;
  let ptr2 = collection_2.length - 1;
  let ptr3 = 0;
  const size3 = collection_3.length;
  while (ptr1 < size1 || ptr2 >= 0 || ptr3 < size3) {
    const value1 = ptr1 < size1 ? collection_1[ptr1] : undefined;
    const value2 = ptr2 >= 0 ? collection_2[ptr2] : undefined;
    const value3 = ptr3 < size3 ? collection_3[ptr3] : undefined;

    if (
      value1 !== undefined &&
      (value2 === undefined || value1 <= value2) &&
      (value3 === undefined || value1 <= value3)
    ) {
      out.push(value1);
      ptr1++;
    } else if (
      value2 !== undefined &&
      (value1 === undefined || value2 <= value1) &&
      (value3 === undefined || value2 <= value3)
    ) {
      out.push(value2);
      ptr2--;
    } else if (value3 !== undefined) {
      out.push(value3);
      ptr3++;
    }
  }
  return out;
}

const c1: number[] = [1, 2, 3, 4];
const c2: number[] = [5, 2, 1];
const c3: number[] = [5, 6, 7];
console.log(merge(c1, c2, c3));
