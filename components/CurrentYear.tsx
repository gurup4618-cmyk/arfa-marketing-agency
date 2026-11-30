"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};
const getYear = () => new Date().getFullYear();
const getServerYear = () => "";

export default function CurrentYear() {
  const year = useSyncExternalStore<number | string>(subscribe, getYear, getServerYear);
  return <>{year}</>;
}
