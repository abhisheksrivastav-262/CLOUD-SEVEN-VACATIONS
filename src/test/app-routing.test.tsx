import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";
import { routeTree } from "@/routeTree.gen";
import { destinations, packages } from "@/lib/travel-data";

const paths = ["/","/about","/destinations","/destinations/international","/destinations/domestic",
  "/services","/packages","/packages/honeymoon","/packages/family","/contact","/enquiry",
  ...destinations.map(d=>"/destinations/"+d.slug), ...packages.map(p=>"/packages/"+p.slug)];
describe("App routing",()=>{
  const router=createRouter({routeTree,context:{queryClient:new QueryClient()}});
  it.each(paths)("matches %s",path=>{
    expect(router.matchRoutes(path).at(-1)?.routeId).not.toBe(rootRouteId);
  });
  it("has eight international and eight Indian guides",()=>{
    expect(destinations.filter(d=>d.region==="international")).toHaveLength(8);
    expect(destinations.filter(d=>d.region==="domestic")).toHaveLength(8);
  });
});
