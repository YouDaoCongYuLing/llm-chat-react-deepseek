import { createBrowserRouter } from "react-router-dom";
import HomePage from "@/views/HomePage";
import ChatView from "@/views/ChatView";

const router = createBrowserRouter([
    {
        path:'/',
        element: <HomePage />
    },
    {
        path: '/chat',
        element: <ChatView />
    }
])

export default router