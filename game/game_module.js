/* ============================================================
   SUI'S ROOM — Game Module for Internal Beyond
   A pixel-art life sim / visual novel module
   ============================================================ */
(function(){
'use strict';

/* ── CONFIGURATION ─────────────────────────────────────── */
const GAME_W = 1672, GAME_H = 941;
const SPRITE_SIZE = 147;           // walk/idle frame size
const LIE_FW = 205, LIE_FH = 151; // lie frame (614/3 ≈ 205)
const CHAR_SPEED = 9;           // v49i：语义改为"每 16.7ms 走多少像素"（时间归一化后与帧率无关；想更快就调大这个数）
const WALK_FPS = 6;               // walk animation speed
const IDLE_INTERVAL = 3500;       // ms between idle blinks
const TYPE_SPEED = 35;            // ms per character (typewriter)
const DIALOGUE_MAX_CHARS = 120;   // chars per dialogue page (3 lines)
const DIALOGUE_MAX_LINES = 3;     // 对话框可视行数（文本区高度≈32%×334px≈3行，overflow:hidden）
const DIALOGUE_LINE_CHARS = 44;   // 每可视行可容纳的全角字符数（半角抉0.5计，文本区宽≈845px/18px≈46，田44保底）

/* ── WALKABLE AREA ─────────────────────────────────────── */
const WALK_POLY = [
  {x:95,y:600},{x:265,y:475},{x:450,y:400},{x:700,y:380},
  {x:1080,y:380},{x:1100,y:560},{x:1100,y:845},{x:95,y:845}
];
const OBSTACLES = [
  {type:'circle',x:890,y:618,r:84},    /* 水晶球圆桌本体（缩小：桌前/周围地面光影可通行） */
  {type:'rect',x:824,y:524,w:132,h:60}, /* 桌后窄缓冲带：避免角色站在桌正后方时与桌面像素重叠 */
  {type:'rect',x:300,y:650,w:170,h:100},
  {type:'rect',x:105,y:625,w:160,h:140}
];

/* ── CRYSTAL FLOOR LIGHT (walkable) ────────────────────── */
/* 水晶球投在地面的光晕区域：可行走；角色走入时，光会渐渐投在她身上 */
const CRYSTAL_FLOOR_LIGHT = {x:885,y:650,r:140};

/* ── INTERACTIVE OBJECTS ───────────────────────────────── */
const INTERACTIONS = [
  {id:'bed',      x:350, y:550, iconX:300, iconY:380, face:'up',   label:'休息'},
  {id:'tea',      x:350, y:770, iconX:370, iconY:680, face:'up',   label:'茶歇'},
  {id:'crystal',  x:810, y:660, iconX:925, iconY:685, face:'up',   label:'占卜'},
  {id:'desk',     x:1070,y:560, iconX:1240,iconY:430, face:'right',label:'游戏'},
  {id:'wardrobe', x:480, y:430, iconX:480, iconY:310, face:'up',   label:'衣柜'}
];

/* ── BED POSITION ──────────────────────────────────────── */
const BED_LIE_X = 155, BED_LIE_Y = 293;
const BED_STAND_X = 350, BED_STAND_Y = 550;
const BED_SLEEP_WALK_X = 450, BED_SLEEP_WALK_Y = 460;

/* ── OUTFITS ───────────────────────────────────────────── */
const OUTFITS = [
  {id:'eyepatch_dress', label:'Gothic Dress',
   walk:'game/sprites/walk_eyepatch_dress.png', idle:'game/sprites/idle_eyepatch_dress.png',
   lie:'game/sprites/lie_eyepatch_dress.png', portrait:'game/portraits/eyepatch_dress.png'},
  {id:'nopatch_dress', label:'Gothic Dress (no patch)',
   walk:'game/sprites/walk_nopatch_dress.png', idle:'game/sprites/idle_nopatch_dress.png',
   lie:'game/sprites/lie_nopatch_dress.png', portrait:'game/portraits/nopatch_dress.png'},
  {id:'casual', label:'Casual',
   walk:'game/sprites/walk_casual.png', idle:'game/sprites/idle_casual.png',
   lie:'game/sprites/lie_casual.png', portrait:'game/portraits/casual.png'},
  {id:'salome', label:'Salome',
   walk:'game/sprites/walk_salome.png', idle:'game/sprites/idle_salome.png',
   lie:'game/sprites/lie_salome.png', portrait:'game/portraits/salome.png'},
  {id:'jk', label:'JK',
   walk:'game/sprites/walk_jk.png', idle:'game/sprites/idle_jk.png',
   lie:'game/sprites/lie_jk.png', portrait:'game/portraits/jk.png'},
  {id:'wedding', label:'Wedding',
   walk:'game/sprites/walk_wedding.png', idle:'game/sprites/idle_wedding.png',
   lie:'game/sprites/lie_wedding.png', portrait:'game/portraits/wedding.png'}
];
