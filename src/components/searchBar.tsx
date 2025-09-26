import React from 'react';
import {Search} from "lucide-react";

const SearchBar = () => {
    return (
        <div className='search-bar hidden sm:flex items-center gap-2 rounded-md ring-1 ring-gray px-2 py-1 shadow-md '>
            <Search />
            <input id='search' type='text' placeholder='Search...' className='search-input' />
        </div>
    );
};

export default SearchBar;