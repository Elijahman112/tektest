# AI Rules for PhoneFree Application

This document outlines the core technologies and specific library usage guidelines for developing the PhoneFree application. Adhering to these rules ensures consistency, maintainability, and leverages the strengths of the chosen tech stack.

## Tech Stack Description

The PhoneFree application is built using a modern web development stack, focusing on performance, developer experience, and a rich user interface.

*   **React**: A declarative, component-based JavaScript library for building user interfaces.
*   **TypeScript**: A typed superset of JavaScript that compiles to plain JavaScript, enhancing code quality and developer productivity.
*   **Vite**: A fast and opinionated build tool that provides an instant development server and optimized build process.
*   **Tailwind CSS**: A utility-first CSS framework for rapidly building custom designs directly in your markup.
*   **shadcn/ui**: A collection of reusable components built with Radix UI and styled with Tailwind CSS, providing a consistent and accessible UI.
*   **Lucide React**: A library of beautiful and customizable open-source icons, integrated for visual elements.
*   **React Router**: A standard library for routing in React applications, managing navigation and URL synchronization.
*   **React Query**: A powerful library for fetching, caching, synchronizing, and updating server state in React.
*   **Framer Motion**: A production-ready motion library for React, making animations simple and powerful.
*   **React Context API**: Used for managing global state within the application, such as theme and timer data.

## Library Usage Rules

To maintain consistency and leverage the existing setup, please follow these guidelines when implementing new features or modifying existing ones:

*   **UI Components**: Always prioritize using components from `shadcn/ui` (e.g., `Button`, `Card`, `Dialog`, `Tabs`, `Progress`, `Slider`, `Switch`, `Avatar`, `Badge`, `Input`, `Label`). If a required component is not available in `shadcn/ui` or needs significant customization, create a new component in `src/components/` and style it exclusively with Tailwind CSS. **Do not modify `src/components/ui/*` files directly.**
*   **Icons**: Use icons from the `lucide-react` package for all visual iconography.
*   **Styling**: All styling should be done using **Tailwind CSS classes**. Avoid writing custom CSS in separate files or using inline styles, except for global styles defined in `src/index.css`.
*   **Routing**: Use `react-router-dom` for all navigation within the application. Define routes in `src/App.tsx`.
*   **State Management**:
    *   For client-side global state (e.g., theme, timer status, user settings), use the existing React Context API (`src/contexts/`).
    *   For server-side data fetching, caching, and synchronization, use `@tanstack/react-query`.
*   **Animations**: Use `framer-motion` for any animations or transitions.
*   **Notifications**: Use the `useToast` hook (from `src/hooks/use-toast.ts` which wraps `@radix-ui/react-toast`) for general notifications and `sonner` (from `@/components/ui/sonner`) for more persistent or distinct messages.
*   **Utility Functions**: Use the `cn` utility function from `src/lib/utils.ts` for conditionally applying and merging Tailwind CSS classes.
*   **Date Handling**: If date manipulation or formatting is required, use the `date-fns` library.
*   **Local Storage**: Continue to use `localStorage` for client-side persistence of user data and application settings.