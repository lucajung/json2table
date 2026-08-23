const data = [
    { Name: 'John Doe', Age: 30, Country: 'USA' },
    { Name: 'Jane Smith', Age: 25, Country: 'Canada' },
    { Name: 'Michael Johnson', Age: 28, Country: 'USA' },
    { Name: 'Emily Brown', Age: 22, Country: 'Canada' },
    { Name: 'David Lee', Age: 32, Country: 'Australia' },
    { Name: 'Sophia Chen', Age: 27, Country: 'Australia' },
    { Name: 'James Kim', Age: 31, Country: 'USA' },
    { Name: 'Isabella Wang', Age: 29, Country: 'Canada' },
    { Name: 'Oliver Wong', Age: 24, Country: 'Canada' },
    { Name: 'Emma Liu', Age: 26, Country: 'Australia' }
];

const config = {
    group: ['Country'],
};

const customAttributesConfig = {
    group: ['Country'],
    tableClass: 'legacy-demo-table',
    classNames: {
        table: 'custom-demo-table',
        thead: 'custom-demo-head',
        tbody: 'custom-demo-body',
        headerRow: 'custom-demo-header-row',
        headerCell: 'custom-demo-header-cell',
        bodyRow: rowIndex => rowIndex % 2 === 0 ? 'custom-demo-row custom-demo-row-even' : 'custom-demo-row custom-demo-row-odd',
        bodyCell: (_value, _rowIndex, _columnIndex, key) => key === 'Country' ? 'custom-demo-country-cell' : 'custom-demo-cell',
    },
    ids: {
        table: 'people-demo-table',
        thead: 'people-demo-table-head',
        tbody: 'people-demo-table-body',
        headerRow: 'people-demo-header-row',
        headerCell: (key, columnIndex) => `people-demo-heading-${columnIndex}-${key.toLowerCase()}`,
        bodyRow: rowIndex => `people-demo-row-${rowIndex}`,
        bodyCell: (_value, rowIndex, columnIndex, key) => `people-demo-cell-${rowIndex}-${columnIndex}-${key.toLowerCase()}`,
    },
};

document.addEventListener("DOMContentLoaded", function () {
    document.getElementById("table-normal").appendChild(render(data, {}));
    document.getElementById("table-grouped").appendChild(render(data, config));
    document.getElementById("table-custom-attributes").appendChild(render(data, customAttributesConfig));
});
