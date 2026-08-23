const assert = require('assert');
const { render } = require('../dist/cjs');

class FakeNode {
    constructor(tagName, textContent = '') {
        this.tagName = tagName;
        this.textContent = textContent;
        this.children = [];
        this.rowSpan = 1;
        this.id = '';
        this.classNames = [];
        this.classList = {
            add: (className) => {
                if (className === '') {
                    throw new Error('Empty class names are invalid');
                }
                this.classNames.push(className);
            },
        };
    }

    appendChild(child) {
        this.children.push(child);
        return child;
    }
}

global.document = {
    createElement: (tagName) => new FakeNode(tagName),
    createTextNode: (textContent) => new FakeNode('#text', textContent),
};

function cells(row) {
    return row.children.map(cell => ({
        value: cell.children.map(child => child.textContent).join(''),
        rowSpan: cell.rowSpan,
    }));
}

function tableRows(table) {
    return table.children[1].children;
}

function tableHeaderRow(table) {
    return table.children[0].children[0];
}

{
    const table = render([]);
    assert.deepStrictEqual(table.children[0].children[0].children, []);
    assert.deepStrictEqual(tableRows(table), []);
}

{
    const table = render([{name: 'Ada'}]);
    assert.deepStrictEqual(table.classNames, []);
}

{
    const table = render([{name: 'Ada'}], {tableClass: 'compact striped'});
    assert.deepStrictEqual(table.classNames, ['compact', 'striped']);
}

{
    const table = render([{name: 'Ada'}], {
        tableClass: 'legacy',
        classNames: {
            table: 'modern',
            thead: 'table-head',
            tbody: 'table-body',
            headerRow: 'heading',
            headerCell: 'heading-cell',
            bodyRow: 'data-row',
            bodyCell: 'data-cell',
        },
        ids: {
            table: 'people',
            thead: 'people-head',
            tbody: 'people-body',
            headerRow: 'people-heading',
            headerCell: (key, columnIndex) => `heading-${columnIndex}-${key}`,
            bodyRow: rowIndex => `row-${rowIndex}`,
            bodyCell: (_value, rowIndex, columnIndex, key) => `cell-${rowIndex}-${columnIndex}-${key}`,
        },
    });

    assert.deepStrictEqual(table.classNames, ['legacy', 'modern']);
    assert.strictEqual(table.id, 'people');
    assert.deepStrictEqual(table.children[0].classNames, ['table-head']);
    assert.strictEqual(table.children[0].id, 'people-head');
    assert.deepStrictEqual(table.children[1].classNames, ['table-body']);
    assert.strictEqual(table.children[1].id, 'people-body');
    assert.deepStrictEqual(tableHeaderRow(table).classNames, ['heading']);
    assert.strictEqual(tableHeaderRow(table).id, 'people-heading');
    assert.deepStrictEqual(tableHeaderRow(table).children[0].classNames, ['heading-cell']);
    assert.strictEqual(tableHeaderRow(table).children[0].id, 'heading-0-name');
    assert.deepStrictEqual(tableRows(table)[0].classNames, ['data-row']);
    assert.strictEqual(tableRows(table)[0].id, 'row-0');
    assert.deepStrictEqual(tableRows(table)[0].children[0].classNames, ['data-cell']);
    assert.strictEqual(tableRows(table)[0].children[0].id, 'cell-0-0-name');
}

{
    const table = render([
        {country: 'USA', city: 'Boston', name: 'Ada', age: 36},
        {country: 'Canada', city: 'Toronto', name: 'Grace', age: 40},
        {country: 'USA', city: 'Austin', name: 'Linus', age: 31},
        {country: 'Canada', city: 'Toronto', name: 'Margaret', age: 45},
    ], {group: ['country', 'city']});

    const rows = tableRows(table).map(cells);

    assert.deepStrictEqual(rows[0], [
        {value: 'Canada', rowSpan: 2},
        {value: 'Toronto', rowSpan: 2},
        {value: 'Grace', rowSpan: 1},
        {value: '40', rowSpan: 1},
    ]);
    assert.deepStrictEqual(rows[1], [
        {value: 'Margaret', rowSpan: 1},
        {value: '45', rowSpan: 1},
    ]);
    assert.deepStrictEqual(rows[2], [
        {value: 'USA', rowSpan: 2},
        {value: 'Austin', rowSpan: 1},
        {value: 'Linus', rowSpan: 1},
        {value: '31', rowSpan: 1},
    ]);
    assert.deepStrictEqual(rows[3], [
        {value: 'Boston', rowSpan: 1},
        {value: 'Ada', rowSpan: 1},
        {value: '36', rowSpan: 1},
    ]);
}

{
    const table = render([
        {country: 'Canada', city: 'Paris', name: 'A'},
        {country: 'France', city: 'Paris', name: 'B'},
    ], {group: ['country', 'city']});

    const rows = tableRows(table).map(cells);
    assert.deepStrictEqual(rows[0].slice(0, 2), [
        {value: 'Canada', rowSpan: 1},
        {value: 'Paris', rowSpan: 1},
    ]);
    assert.deepStrictEqual(rows[1].slice(0, 2), [
        {value: 'France', rowSpan: 1},
        {value: 'Paris', rowSpan: 1},
    ]);
}
