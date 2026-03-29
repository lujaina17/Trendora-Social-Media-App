import {
    Navbar,
    NavbarBrand,
    NavbarContent,
    NavbarItem,
    DropdownItem,
    DropdownTrigger,
    Dropdown,
    DropdownMenu,
    Avatar,
} from "@heroui/react";
import { Link, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../../context/AuthContext";
import { House, UserRound, Bell, Settings, LogOut } from 'lucide-react'; // ضفت أيقونات جديدة

export default function NavbarComponent() {
    const { isLoggedIn, setIsLoggedIn, userData } = useContext(AuthContext)
    const navigate = useNavigate()

    function handleLogout() {
        localStorage.removeItem('token')
        setIsLoggedIn(false) // خليتها false بدل null عشان تبقى منطقية أكتر مع Boolean
        navigate('/login')
    }

    return (
        <Navbar className="mx-auto w-full max-w-7xl flex items-center px-4 sm:px-10 border-b border-gray-100 shadow-sm">
            {/* Left: Logo */}
            <div className="flex items-center">
                <NavbarBrand>
                    <p className="font-black text-3xl text-[#0E1E66] tracking-tight">Trendora</p>
                </NavbarBrand>
            </div>

            {/* Center: Navigation Links */}
            {isLoggedIn && (
                <div className="flex gap-6 border rounded-2xl bg-gray-50/50 border-gray-200 px-6 py-2 mx-auto shadow-sm">
                    <NavbarItem>
                        <Link to="/" className="flex items-center gap-2 text-blue-800 hover:text-blue-600 font-bold transition-colors">
                            <House size={18} /> <span className="hidden md:inline">Feed</span>
                        </Link>
                    </NavbarItem>

                    <NavbarItem>
                        <Link to="/profile" className="flex items-center gap-2 text-blue-800 hover:text-blue-600 font-bold transition-colors">
                            <UserRound size={18} /> <span className="hidden md:inline">Profile</span>
                        </Link>
                    </NavbarItem>

                    <NavbarItem>
                        <Link to="/notifications" className="flex items-center gap-2 text-blue-800 hover:text-blue-600 font-bold transition-colors relative">
                            <Bell size={18} /> 
                            <span className="hidden md:inline">Notifications</span>
                            {/* نقطة إشعار وهمية للشكل بس */}
                            <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
                        </Link>
                    </NavbarItem>
                </div>
            )}

            {/* Right: Avatar + Dropdown */}
            {isLoggedIn && (
                <div className="flex items-center gap-3">
                    <Dropdown placement="bottom-end" backdrop="blur">
                        <DropdownTrigger>
                            <div className="flex items-center gap-3 cursor-pointer hover:bg-gray-100 p-1 pr-3 rounded-full transition-all border border-transparent hover:border-gray-200">
                                <Avatar
                                    isBordered
                                    as="button"
                                    className="transition-transform shrink-0"
                                    color="primary"
                                    name={userData?.name}
                                    size="sm"
                                    src={userData?.photo}
                                />
                                <div className="hidden sm:flex flex-col items-start leading-none">
                                    <span className="font-bold text-sm text-blue-900">{userData?.name}</span>
                                    <span className="text-[10px] text-gray-400 font-medium tracking-wide">MEMBER</span>
                                </div>
                            </div>
                        </DropdownTrigger>

                        <DropdownMenu aria-label="Profile Actions" variant="flat" disabledKeys={["header"]}>
                            <DropdownItem key="header" className="h-14 gap-2 opacity-100 cursor-default">
                                <p className="font-bold text-gray-500 text-xs">SIGNED IN AS</p>
                                <p className="font-bold text-blue-800">{userData?.email}</p>
                            </DropdownItem>
                            
                            <DropdownItem 
                                key="profile" 
                                startContent={<UserRound size={18}/>}
                                onPress={() => navigate("/profile")}
                                className="font-bold"
                            >
                                My Profile
                            </DropdownItem>

                            <DropdownItem 
                                key="settings" 
                                startContent={<Settings size={18}/>}
                                onPress={() => navigate("/settings")} // ده بيوديكي لصفحة تغيير الباسورد
                                className="font-bold"
                            >
                                Settings
                            </DropdownItem>

                            <DropdownItem 
                                key="logout" 
                                color="danger" 
                                className="text-danger font-bold"
                                startContent={<LogOut size={18}/>}
                                onPress={handleLogout}
                            >
                                Log Out
                            </DropdownItem>
                        </DropdownMenu>
                    </Dropdown>
                </div>
            )}
        </Navbar>
    )
}