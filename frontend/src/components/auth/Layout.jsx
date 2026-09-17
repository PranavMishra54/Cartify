import { Outlet } from "react-router-dom";


function  AuthLayout() { 
    return (
        <div className="flex min-h-screen items-center w-full">
            <div className="hidden lg:flex items-center justify-cenetr bg-black">
                <div className="max-w-md space-y-6 text-center text-primary-font"></div>
                <h1>
                    Welcome to Cartify
                </h1>
            </div>
            <div>
                <Outlet/>
            </div>
        </div>
    );
} ;

export default AuthLayout;