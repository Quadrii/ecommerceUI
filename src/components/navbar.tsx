import React from 'react';
import Link from "next/link";
import Image from "next/image";
import SearchBar from "@/components/searchBar";
import {Bell, Home} from "lucide-react";
import ShoppingCartIcon from "@/components/shoppingCartIcon";

const Navbar = () => {
    return (
        <nav className="navbar w-full flex items-center justify-between border-b border-gray-200 px-4 py-4">
            <Link href='/' className='flex items-center'>
                <Image src='/ecomlogo.png' alt='ecommercelogo' width={50} height={50} className='w-6 h-6 md:w-9 md:h-9' />
                <p className='hidden md:block text-md font-medium tracking-wider'>Qcommerce</p>
            </Link>
            <div className='flex items-center gap-5'>
                <SearchBar />
                <Link href='/'>
                    <Home className='w-4 h-4 text-gray-600' />
                </Link>
                <Bell className='w-4 h-4 text-gray-600' />
                <ShoppingCartIcon  />
                <Link href='/login'>
                    Sign in
                </Link>
            </div>
        </nav>
    );
};

export default Navbar;