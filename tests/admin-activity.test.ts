import assert from "node:assert/strict";
import test from "node:test";
import { activitySeries, activityWindow } from "../src/lib/admin/activity-series";
test("activity window uses seven Nigerian calendar dates",()=>{
 const w=activityWindow(new Date("2026-12-23T23:15:00Z"));
 assert.deepEqual(w.days,["2026-12-18","2026-12-19","2026-12-20","2026-12-21","2026-12-22","2026-12-23","2026-12-24"]);
 assert.equal(w.start,"2026-12-17T23:00:00.000Z");
 assert.equal(w.end,"2026-12-23T23:15:00.000Z");
});
test("activity groups timestamps by WAT and ignores dates outside range",()=>{
 const days=["2026-12-23","2026-12-24"];
 const values=activitySeries(days,["2026-12-23T22:59:59Z","2026-12-23T23:00:00Z","invalid","2026-12-25T12:00:00Z"],["2026-12-23T23:42:00Z","2026-12-23T23:45:00Z"]);
 assert.deepEqual(values,[{date:days[0],inquiries:1,content:0},{date:days[1],inquiries:1,content:2}]);
});
test("missing activity produces genuine zero values",()=>{
 assert.deepEqual(activitySeries(["2026-12-24"],[],[]),[{date:"2026-12-24",inquiries:0,content:0}]);
});
