"use client";

import React, { useState } from "react";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";

function NavigationMenuComp() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const menuItem = [
    { id: 1, name: "About" },
    { id: 2, name: "Features" },
    { id: 3, name: "Pricing" },
    { id: 4, name: "Contact" },
    { id: 5, name: "Resources" },
  ];
  return (
    <div className="container mx-auto mt-2 px-3 sm:px-4">
      <div className="flex flex-row justify-between items-center p-3 sm:p-4 md:p-2 gap-4">
        <Link href="/" className="shrink-0">
          <Image
            width={100}
            height={50}
            alt="Logo"
            src="/Logo.png"
            className="h-5 w-auto lg:h-8 lg:w-auto object-contain"
          />
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center">
          <NavigationMenu>
            <NavigationMenuList className="gap-2 lg:gap-4 flex-wrap">
              {menuItem.slice(0, 4).map((item) => (
                <NavigationMenuItem key={item.id}>
                  <Link
                    className="hover:underline text-sm lg:text-base px-2"
                    href={`/${item.name}`}
                  >
                    {item.name}
                  </Link>
                </NavigationMenuItem>
              ))}
              <NavigationMenuItem>
                <NavigationMenuTrigger className="text-sm lg:text-base">
                  {menuItem[4].name}
                </NavigationMenuTrigger>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>
        </nav>

        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <Link href={"/signin"} className="text-sm hidden sm:inline">
            Sign In
          </Link>
          <Button
            variant="outline"
            size="sm"
            className="sm:size-default text-xs sm:text-sm"
          >
            Get Started
          </Button>
          <button
            type="button"
            aria-label="Toggle menu"
            className="md:hidden p-2 rounded-md hover:bg-muted"
            onClick={() => setMobileOpen((o) => !o)}
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {mobileOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden border-t py-4 px-3 flex flex-col gap-2">
          {menuItem.map((item) => (
            <Link
              key={item.id}
              href={item.id === 5 ? "#" : `/${item.name}`}
              className="py-2 px-3 rounded-md hover:bg-muted text-sm"
              onClick={() => setMobileOpen(false)}
            >
              {item.name}
            </Link>
          ))}
          <Link
            href="/signin"
            className="py-2 px-3 text-sm sm:hidden"
            onClick={() => setMobileOpen(false)}
          >
            Sign In
          </Link>
        </div>
      )}
    </div>
  );
}

export default NavigationMenuComp;
