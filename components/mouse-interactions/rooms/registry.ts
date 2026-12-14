"use client";

import type { ComponentType } from "react";
import { NeoBrutalistRoom } from "./neo-brutalist-room";
import { GlassmorphismRoom } from "./glassmorphism-room";
import { EditorialRoom } from "./editorial-room";
import { LiquidGlassRoom } from "./liquid-glass-room";
import type { RoomProps } from "./types";
import { ROOMS as ROOM_CATALOG } from "../../../lib/mouse-interactions/rooms";
import type { RoomCatalogEntry, PrimitiveConfig, PrimitiveType, RoomStageConfig } from "../../../lib/mouse-interactions/rooms";

export type { PrimitiveConfig, PrimitiveType, RoomStageConfig };

/**
 * 风格房间注册表 — 数据驱动, Cursor Lab 和详情页都从这里取。
 *
 * 两种房间:
 *  - Component: 独立实现, 直接渲染 <Component showHeader={false} />
 *  - stage (新房间): 原语组合 + 视觉配置, 由 <GenericRoom> 渲染
 */

export interface RoomConfig extends RoomCatalogEntry {
  /** 现有独立房间 */
  Component?: ComponentType<RoomProps>;
}

const ROOM_COMPONENTS: Record<string, ComponentType<RoomProps>> = {
  "neo-brutalist": NeoBrutalistRoom,
  glassmorphism: GlassmorphismRoom,
  editorial: EditorialRoom,
  "liquid-glass": LiquidGlassRoom,
};

export const ROOMS: RoomConfig[] = ROOM_CATALOG.map((room) => {
  const Component = ROOM_COMPONENTS[room.slug];
  return Component ? { ...room, Component } : room;
});

export function getRoomBySlug(slug: string): RoomConfig | undefined {
  return ROOMS.find((r) => r.slug === slug);
}
