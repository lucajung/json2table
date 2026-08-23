type HeaderCellAttribute = string | ((key: string, columnIndex: number) => string | undefined);
type BodyRowAttribute = string | ((rowIndex: number) => string | undefined);
type BodyCellAttribute = string | ((value: string, rowIndex: number, columnIndex: number, key: string) => string | undefined);

export type ElementAttributes = {
    table?: string;
    thead?: string;
    tbody?: string;
    headerRow?: string;
    headerCell?: HeaderCellAttribute;
    bodyRow?: BodyRowAttribute;
    bodyCell?: BodyCellAttribute;
}

export type RenderAttributes = {
    tableClass: string;
    classNames: ElementAttributes;
    ids: ElementAttributes;
}