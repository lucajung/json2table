(function () {
    var exports = {};
    var module = { exports: exports };
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.render = render;
    /**
     * Renders a HTML table based on the provided data and configuration.
     *
     * @param data - An array of TableItem objects representing the data to be rendered in the table.
     * @param config - An optional Config object containing configuration options for rendering the table.
     * @returns The HTMLTableElement representing the rendered table.
     */
    function render(data, config = {}) {
        var _a, _b;
        const keys = new Set();
        data.forEach(tableItem => {
            Object.keys(tableItem).forEach(key => keys.add(key));
        });
        const computedData = reformat(data, Array.from(keys));
        const groupingKeys = [];
        const attributes = {
            tableClass: '',
            classNames: (_a = config.classNames) !== null && _a !== void 0 ? _a : {},
            ids: (_b = config.ids) !== null && _b !== void 0 ? _b : {},
        };
        if (config.hasOwnProperty('group') && config.group !== undefined) {
            const availableKeys = Array.from(keys);
            config.group.forEach(key => {
                if (availableKeys.indexOf(key) !== -1 && groupingKeys.indexOf(key) === -1) {
                    groupingKeys.push(key);
                }
            });
            sortByGroups(computedData, groupingKeys);
        }
        if (config.hasOwnProperty('tableClass') && config.tableClass !== undefined) {
            attributes.tableClass = config.tableClass;
        }
        const header = getHeader(computedData);
        return createHTMLTable(computedData, header, groupingKeys, attributes);
    }
    /**
     * Gets the header labels for the computed data.
     *
     * @param data - An array of ComputedTableItem objects representing the computed data.
     * @returns An array of strings representing the header labels for the table.
     */
    function getHeader(data) {
        const header = [];
        if (data.length === 0) {
            return header;
        }
        data[0].keys.forEach(key => {
            if (header.indexOf(key) === -1) {
                header.push(key);
            }
        });
        return header;
    }
    /**
    * Creates the HTML table element based on the computed data and header labels.
    *
    * @param data - An array of ComputedTableItem objects representing the computed data for the table.
    * @param keys - An array of strings representing the header labels for the table.
    * @returns The HTMLTableElement representing the rendered table.
    */
    function createHTMLTable(data, keys, groupingKeys, attributes) {
        const table = document.createElement('table');
        addClassNames(table, attributes.tableClass);
        addClassNames(table, attributes.classNames.table);
        setId(table, attributes.ids.table);
        const thead = document.createElement('thead');
        addClassNames(thead, attributes.classNames.thead);
        setId(thead, attributes.ids.thead);
        const tbody = document.createElement('tbody');
        addClassNames(tbody, attributes.classNames.tbody);
        setId(tbody, attributes.ids.tbody);
        table.appendChild(thead);
        table.appendChild(tbody);
        const tr = document.createElement('tr');
        addClassNames(tr, attributes.classNames.headerRow);
        setId(tr, attributes.ids.headerRow);
        keys.forEach((key, columnIndex) => {
            const th = document.createElement('th');
            addClassNames(th, resolveHeaderCellAttribute(attributes.classNames.headerCell, key, columnIndex));
            setId(th, resolveHeaderCellAttribute(attributes.ids.headerCell, key, columnIndex));
            th.appendChild(document.createTextNode(key));
            tr.appendChild(th);
        });
        thead.appendChild(tr);
        calculateRowSpan(data, groupingKeys).forEach((row, rowIndex) => {
            const trBody = document.createElement('tr');
            addClassNames(trBody, resolveBodyRowAttribute(attributes.classNames.bodyRow, rowIndex));
            setId(trBody, resolveBodyRowAttribute(attributes.ids.bodyRow, rowIndex));
            row.forEach(value => {
                const td = document.createElement('td');
                addClassNames(td, resolveBodyCellAttribute(attributes.classNames.bodyCell, value.value, rowIndex, value.columnIndex, value.key));
                setId(td, resolveBodyCellAttribute(attributes.ids.bodyCell, value.value, rowIndex, value.columnIndex, value.key));
                td.appendChild(document.createTextNode(value.value));
                td.rowSpan = value.rowSpan;
                trBody.appendChild(td);
            });
            tbody.appendChild(trBody);
        });
        return table;
    }
    function addClassNames(element, classNames) {
        classNames === null || classNames === void 0 ? void 0 : classNames.split(/\s+/).filter(Boolean).forEach(className => element.classList.add(className));
    }
    function setId(element, id) {
        if (id !== undefined && id !== '') {
            element.id = id;
        }
    }
    function resolveHeaderCellAttribute(attribute, key, columnIndex) {
        if (typeof attribute === 'function') {
            return attribute(key, columnIndex);
        }
        return attribute;
    }
    function resolveBodyRowAttribute(attribute, rowIndex) {
        if (typeof attribute === 'function') {
            return attribute(rowIndex);
        }
        return attribute;
    }
    function resolveBodyCellAttribute(attribute, value, rowIndex, columnIndex, key) {
        if (typeof attribute === 'function') {
            return attribute(value, rowIndex, columnIndex, key);
        }
        return attribute;
    }
    /**
     * Reformats the original data into an array of ComputedTableItem objects based on provided keys.
     *
     * @param data - An array of TableItem objects representing the original data.
     * @param keys - An array of strings representing the keys to include in the ComputedTableItem objects.
     * @returns An array of ComputedTableItem objects representing the reformatted data.
     */
    function reformat(data, keys) {
        const result = [];
        data.forEach(tableItem => {
            result.push({
                keys: keys,
                values: keys.map(key => Object.prototype.hasOwnProperty.call(tableItem, key) ? formatValue(tableItem[key]) : ''),
            });
        });
        return result;
    }
    /**
     * Formats JSON values for insertion into text nodes.
     *
     * @param value - The value to format.
     * @returns A string representation of the provided value.
     */
    function formatValue(value) {
        if (value === null || value === undefined) {
            return '';
        }
        if (typeof value === 'object') {
            return JSON.stringify(value);
        }
        return String(value);
    }
    /**
     * Sorts the computed data in-place based on the configured group keys.
     *
     * @param data - An array of ComputedTableItem objects representing the computed data for the table.
     * @param keys - The keys by which to group the data.
     */
    function sortByGroups(data, keys) {
        const indexes = keys.map(key => { var _a; var _b; return (_b = (_a = data[0]) === null || _a === void 0 ? void 0 : _a.keys.indexOf(key)) !== null && _b !== void 0 ? _b : -1; }).filter(index => index !== -1);
        data.sort((a, b) => {
            for (const index of indexes) {
                const first = a.values[index].toLocaleLowerCase();
                const second = b.values[index].toLocaleLowerCase();
                if (first < second) {
                    return -1;
                }
                if (first > second) {
                    return 1;
                }
            }
            return 0;
        });
    }
    function calculateRowSpan(data, keys) {
        const result = data.map(() => []);
        if (data.length === 0) {
            return result;
        }
        for (let i = 0; i < data[0].keys.length; i++) {
            const groupingIndex = keys.indexOf(data[0].keys[i]);
            const addWithoutRowSpan = groupingIndex === -1;
            let rowSpan = 1;
            for (let k = data.length - 1; k > 0; k--) {
                const currentValue = data[k].values[i];
                const nextValue = data[k - 1].values[i];
                if (currentValue !== nextValue || addWithoutRowSpan || !hasSameParentGroup(data[k], data[k - 1], keys, groupingIndex)) {
                    result[k].push({ value: currentValue, rowSpan: rowSpan, key: data[k].keys[i], columnIndex: i });
                    rowSpan = 1;
                }
                else {
                    rowSpan++;
                }
            }
            result[0].push({ value: data[0].values[i], rowSpan: rowSpan, key: data[0].keys[i], columnIndex: i });
        }
        return result;
    }
    function hasSameParentGroup(currentItem, nextItem, keys, groupingIndex) {
        for (let i = 0; i < groupingIndex; i++) {
            const keyIndex = currentItem.keys.indexOf(keys[i]);
            if (keyIndex !== -1 && currentItem.values[keyIndex] !== nextItem.values[keyIndex]) {
                return false;
            }
        }
        return true;
    }
    
    window.render = module.exports.render || exports.render;
}());
