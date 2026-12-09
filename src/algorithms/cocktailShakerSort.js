export const cocktailShakerSortCode = [
    "while swapped:",
    "    swapped = False",
    " ",
    "    for i in range(start, end):",
    "        if arr[i] > arr[i + 1]:",
    "            arr[i], arr[i + 1] = arr[i + 1], arr[i]",
    "            swapped = True",
    "        else:",
    "            pass",
    " ",
    "    if not swapped:",
    "        break",
    " ",
    "    end -= 1",
    "    swapped = False",
    " ",
    "    for i in range(end - 1, start - 1, -1):",
    "        if arr[i] > arr[i + 1]:",
    "            arr[i], arr[i + 1] = arr[i + 1], arr[i]",
    "            swapped = True",
    "        else:",
    "            pass",
    " ",
    "    start += 1",
    " ",
    "return arr",
];

export function* cocktailShakerSort(input) {
    const arr = [...input];
    const n = arr.length;

    let start = 0;
    let end = n - 1;
    let swapped = true;

    const sorted = new Set();

    const withSorted = (extra = {}) => {
        const m = {};
        sorted.forEach((i) => (m[i] = "sorted"));
        return { ...m, ...extra };
    };

    yield {
        array: [...arr],
        marks: withSorted(),
        message: "칵테일셰이커 정렬을 시작합니다.",
    };

    while (swapped) {
        swapped = false;
        let isNewCircle = false;

        yield {
            array: [...arr],
            marks: withSorted(),
            message: `왼쪽에서 정렬을 시작합니다.`,
            line: 3,
        };
        for (let i = start; i < end; i++) {
            if (isNewCircle) {
                yield {
                    array: [...arr],
                    marks: withSorted(),
                    message: `다음 단계를 시작합니다.`,
                    line: 3,
                };
            }

            yield {
                array: [...arr],
                marks: withSorted({ [i]: "compare", [i + 1]: "compare" }),
                message: `${arr[i]}, ${arr[i + 1]}를 비교합니다.`,
                line: 4,
            };
            if (arr[i] > arr[i + 1]) {
                [arr[i], arr[i + 1]] = [arr[i + 1], arr[i]];
                swapped = true;
                yield {
                    array: [...arr],
                    marks: withSorted({ [i]: "swap", [i + 1]: "swap" }),
                    message: `왼쪽이 더 크므로 자리를 바꿉니다.`,
                    line: 5,
                };
            } else {
                yield {
                    array: [...arr],
                    marks: withSorted({ [i]: "compare", [i + 1]: "compare" }),
                    message: `오른쪽이 더 크므로 건너뜁니다.`,
                    line: 7,
                };
            }
            isNewCircle = true;
        }
        sorted.add(end);
        yield {
            array: [...arr],
            marks: withSorted({ [end]: "sorted" }),
            message: `왼쪽 반복 ${start + 1}회가 끝났습니다.`,
        };

        if (!swapped) {
            yield {
                array: [...arr],
                marks: withSorted(),
                message: `한 번도 스왑되지 않았으므로 반복을 종료합니다.`,
                line: 10,
            };
            break;
        }

        end--;
        swapped = false;
        isNewCircle = false;

        yield {
            array: [...arr],
            marks: withSorted(),
            message: `오른쪽에서 정렬을 시작합니다.`,
            line: 16,
        };

        for (let i = end - 1; i >= start; i--) {
            if (isNewCircle) {
                yield {
                    array: [...arr],
                    marks: withSorted(),
                    message: `다음 단계를 시작합니다.`,
                    line: 16,
                };
            }

            yield {
                array: [...arr],
                marks: withSorted({ [i]: "compare", [i + 1]: "compare" }),
                message: `${arr[i]}, ${arr[i + 1]}를 비교합니다.`,
                line: 17,
            };
            if (arr[i] > arr[i + 1]) {
                [arr[i], arr[i + 1]] = [arr[i + 1], arr[i]];
                swapped = true;
                yield {
                    array: [...arr],
                    marks: withSorted({ [i]: "swap", [i + 1]: "swap" }),
                    message: `왼쪽이 더 크므로 자리를 바꿉니다.`,
                    line: 18,
                };
            } else {
                yield {
                    array: [...arr],
                    marks: withSorted({ [i]: "compare", [i + 1]: "compare" }),
                    message: `오른쪽이 더 크므로 건너뜁니다.`,
                    line: 20,
                };
            }
            isNewCircle = true;
        }
        sorted.add(start);
        yield {
            array: [...arr],
            marks: withSorted({ [start]: "sorted" }),
            message: `오른쪽 반복 ${start + 1}회가 끝났습니다.`,
        };
        if (!swapped) {
            yield {
                array: [...arr],
                marks: withSorted(),
                message: `한 번도 스왑되지 않았으므로 반복을 종료합니다.`,
                line: 0,
            };
            break;
        }
        start++;
    }
    for (let k = 0; k < n; k++) sorted.add(k);
    yield {
        array: [...arr],
        marks: withSorted(),
        message: "정렬이 완료되었습니다.",
    };
}
