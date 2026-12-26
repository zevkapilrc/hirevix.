/**
 * Unified Resume Layout State — Single Source of Truth
 * pages -> columns -> ordered section IDs
 * Read by Rearrange modal, live resume preview, and export pipeline.
 */

export type LayoutColumnId = "left" | "right";

export interface LayoutColumn {
  id: LayoutColumnId;
  sectionIds: string[];
}

export interface LayoutPage {
  id: string;
  columns: LayoutColumn[];
}

export interface ResumeLayoutState {
  pages: LayoutPage[];
  headerLocked: true;
}

export function createPage(index: number, leftIds: string[] = [], rightIds: string[] = []): LayoutPage {
  return {
    id: `page-${index + 1}`,
    columns: [
      { id: "left", sectionIds: [...leftIds] },
      { id: "right", sectionIds: [...rightIds] },
    ],
  };
}

export function createInitialLayoutState(
  leftSections: string[],
  rightSections: string[]
): ResumeLayoutState {
  const uniqueLeft = Array.from(new Set(leftSections));
  const uniqueRight = Array.from(new Set(rightSections.filter((id) => !uniqueLeft.includes(id))));
  return {
    pages: [createPage(0, uniqueLeft, uniqueRight)],
    headerLocked: true,
  };
}

export function syncLegacyFromLayout(state: ResumeLayoutState): {
  leftSections: string[];
  rightSections: string[];
  sectionOrder: string[];
} {
  const leftSections: string[] = [];
  const rightSections: string[] = [];
  for (const page of state.pages) {
    for (const col of page.columns) {
      for (const sid of col.sectionIds) {
        if (col.id === "left" && !leftSections.includes(sid) && !rightSections.includes(sid)) {
          leftSections.push(sid);
        } else if (col.id === "right" && !rightSections.includes(sid) && !leftSections.includes(sid)) {
          rightSections.push(sid);
        }
      }
    }
  }
  return {
    leftSections,
    rightSections,
    sectionOrder: [...leftSections, ...rightSections],
  };
}

export function moveSectionInLayout(
  state: ResumeLayoutState,
  sectionId: string,
  targetPageIndex: number,
  targetColumnId: LayoutColumnId,
  targetIndex?: number
): ResumeLayoutState {
  // Deep copy pages without mutating input state
  const nextPages: LayoutPage[] = state.pages.map((p) => ({
    id: p.id,
    columns: p.columns.map((c) => ({
      id: c.id,
      sectionIds: c.sectionIds.filter((id) => id !== sectionId),
    })),
  }));

  // Ensure target page exists
  while (nextPages.length <= targetPageIndex) {
    nextPages.push(createPage(nextPages.length));
  }

  const page = nextPages[targetPageIndex];
  const col = page.columns.find((c) => c.id === targetColumnId);
  if (!col) return state;

  const insertAt =
    typeof targetIndex === "number"
      ? Math.max(0, Math.min(col.sectionIds.length, targetIndex))
      : col.sectionIds.length;
  col.sectionIds.splice(insertAt, 0, sectionId);

  return {
    pages: nextPages,
    headerLocked: true,
  };
}

export function addPageToLayout(state: ResumeLayoutState): ResumeLayoutState {
  return {
    pages: [...state.pages, createPage(state.pages.length)],
    headerLocked: true,
  };
}

export function removeEmptyPagesFromLayout(state: ResumeLayoutState): ResumeLayoutState {
  const nonEmpty = state.pages.filter((p) =>
    p.columns.some((c) => c.sectionIds.length > 0)
  );
  const pages = nonEmpty.length > 0 ? nonEmpty : [createPage(0)];
  return {
    pages: pages.map((p, idx) => ({
      ...p,
      id: `page-${idx + 1}`,
    })),
    headerLocked: true,
  };
}

export function resetLayoutState(
  defaultLeft: string[],
  defaultRight: string[]
): ResumeLayoutState {
  return createInitialLayoutState(defaultLeft, defaultRight);
}
