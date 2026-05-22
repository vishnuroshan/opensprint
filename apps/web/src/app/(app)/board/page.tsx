"use client";

import { Suspense } from "react";
import BoardView from "./BoardView";

export default function BoardPage() {
  return (
    <Suspense>
      <BoardView />
    </Suspense>
  );
}
