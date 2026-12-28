import Logo from "@/public/logo.svg";
import { Menu, ArrowLeft } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerFooter,
  DrawerHeader,
  DrawerTrigger,
} from "@/components/ui/drawer";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { Separator } from "@/components/ui/separator";
import { Search } from "lucide-react";
import { Button } from "./ui/button";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
export default function NavBar() {
  return (
    // Desktop Version
    <>
      <header className="bg-sidebar p-2.5 min-w-6xl rounded-lg fixed top-1 left-1/2 -translate-x-1/2 sm:block hidden z-20">
        <nav>
          <ul className="flex items-center justify-evenly gap-x-6">
            <li className="flex items-center gap-x-1">
              <Link href={"/"}>
                <Image src={Logo} alt="logo" width={200} height={20}></Image>
              </Link>{" "}
              <InputGroup>
                <InputGroupInput
                  id="input-group-url"
                  placeholder="example.com"
                />

                <InputGroupAddon align="inline-start">
                  <Search size={20} />
                </InputGroupAddon>
              </InputGroup>
            </li>

            <li className="flex items-center gap-x-3">
              <Link href={"/"}>Home</Link>
              <Separator orientation="vertical" />
              <NavigationMenu>
                <NavigationMenuList>
                  <NavigationMenuItem>
                    <NavigationMenuTrigger>Categories</NavigationMenuTrigger>
                    <NavigationMenuContent>
                      <NavigationMenuLink href="/1">Cat1</NavigationMenuLink>
                      <NavigationMenuLink href="/2">Cat2</NavigationMenuLink>
                      <NavigationMenuLink href="/3">Cat3</NavigationMenuLink>
                    </NavigationMenuContent>
                  </NavigationMenuItem>
                </NavigationMenuList>
              </NavigationMenu>
              <Separator orientation="vertical" />
              <Link href={"/books"}>Books</Link>
              <Separator orientation="vertical" />
              <Link href={"/about"}>About</Link>
            </li>
            <li className="flex items-center gap-x-3">
              <Button>Login</Button>
              <Button variant={"secondary"}>Sign Up</Button>
            </li>
          </ul>
        </nav>
      </header>
      {/* Mobile version */}
      <header className="bg-sidebar p-2.5 min-w-screen rounded-sm fixed left-1/2 -translate-x-1/2 sm:hidden block z-20">
        <ul className="flex items-center justify-between">
          <li>
            {" "}
            <Link href={"/"}>
              <Image src={Logo} alt="logo" width={200} height={20}></Image>
            </Link>{" "}
          </li>
          <li>
            <Drawer swipeDirection="right">
              <DrawerTrigger
                render={
                  <Button size={"icon"} variant="outline">
                    <Menu size={20} />
                  </Button>
                }
              >
                Open
              </DrawerTrigger>
              <DrawerContent>
                <div className="flex flex-1 flex-col items-center gap-4 p-4">
                  <Link href={"/"}>Home</Link>

                  <Separator />
                  <Accordion className="w-full rounded-none border-0">
                    <AccordionItem
                      value="categories"
                      className="data-open:bg-transparent"
                    >
                      <AccordionTrigger className="justify-center gap-2 p-1 text-sm font-normal hover:no-underline **:data-[slot=accordion-trigger-icon]:ms-0">
                        Categories
                      </AccordionTrigger>
                      <AccordionContent className="flex flex-col items-center gap-3 pt-2 pb-1 [&_a]:no-underline">
                        <Link href={"/1"}>Cat1</Link>
                        <Link href={"/2"}>Cat2</Link>
                        <Link href={"/3"}>Cat3</Link>
                      </AccordionContent>
                    </AccordionItem>
                  </Accordion>
                  <Separator />
                  <Link href={"/books"}>Books</Link>
                  <Separator />
                  <Link href={"/about"}>About</Link>
                </div>

                <DrawerFooter>
                  <div className="flex flex-col gap-y-2 items-center gap-x-3 mb-5">
                    <Button size={"lg"} className={"w-full"}>
                      Login
                    </Button>
                    <Button
                      variant={"secondary"}
                      className={"w-full"}
                      size={"lg"}
                    >
                      Sign Up
                    </Button>
                  </div>

                  <DrawerClose
                    render={
                      <Button
                        variant="outline"
                        size={"icon-lg"}
                        className={"mx-auto"}
                      >
                        <ArrowLeft></ArrowLeft>
                      </Button>
                    }
                  >
                    Cancel
                  </DrawerClose>
                </DrawerFooter>
              </DrawerContent>
            </Drawer>
          </li>
        </ul>
      </header>
    </>
  );
}
