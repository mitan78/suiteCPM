import { configureStore } from "@reduxjs/toolkit";
import navReducer from './nav/navSlice';
import servicesReducer from './services/servicesSlice';
import footerReducer from './footer/footerSlice';
import contactReducer from './contact/contactSlice';
import aboutReducer from './about/aboutSlice';
import homeReducer from './home/homeSlice';
import expertiseReducer from './expertise/expertiseSlice';

export const store = configureStore({
    reducer: {
        nav: navReducer,
        services: servicesReducer,
        footer: footerReducer,
        contact: contactReducer,
        about: aboutReducer,
        home: homeReducer,
        expertise: expertiseReducer,
    },
});