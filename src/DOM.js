export function appendToBody(tag, content, count) {
    for (let i = 0; i < count; i++) {
        const element = document.createElement(tag);
        element.textContent = content;
        document.body.appendChild(element);
    }
}

export function generateTree(childrenCount, level) {
    function createLevel(currentLevel) {
        const element = document.createElement('DIV');
        element.className = `item_${currentLevel}`;

        if (currentLevel < level) {
            for (let i = 0; i < childrenCount; i++) {
                const child = createLevel(currentLevel + 1);
                element.appendChild(child);
            }
        }
        return element;
    }

    return createLevel(1);
}

export function replaceNodes() {
    const tree = generateTree(2, 3);
    const level2Elements = tree.querySelectorAll('.item_2');

    level2Elements.forEach((divElement) => {
        const sectionElement = document.createElement('SECTION');

        sectionElement.className = divElement.className;

        while (divElement.firstChild) {
            sectionElement.appendChild(divElement.firstChild);
        }

        if (divElement.parentNode) {
            divElement.parentNode.replaceChild(sectionElement, divElement);
        }
    });

    return tree;
}
