import { Link } from '@inertiajs/react';
import React from 'react';
import logoFord from '../../assets/images/logoFord.jpg';
import IconoHamburger from './IconoHamburger';
import UserMenu from './UserMenu';
import { useCart } from "@/Contexts/CartContext";
import { useWishlist } from "@/Contexts/WishListContext";
import SearchBar from './SearchBar';
import { Heart, ShoppingCart } from 'lucide-react';
import MapIcon from '@mui/icons-material/Map';
import DriveEtaIcon from '@mui/icons-material/DriveEta';


type Props = {
    title?: string;
    children?: React.ReactNode;
};

export default function Header({ title, children }: Props) {
    // Load cart and wishlist from context so we can show counts.
    // Use `any` and fallback keys to be resilient during development while contexts stabilize.
    // Replace with proper typed destructuring when your contexts expose explicit keys.
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const cartCtx: any = useCart();
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const wishlistCtx: any = useWishlist();
    const cartItems = cartCtx?.cartItems ?? cartCtx?.items ?? [];
    const wishlistItems = wishlistCtx?.wishlistItems ?? wishlistCtx?.items ?? [];
    // NOTE: compact header adjustments
    // This header version reduces vertical space (smaller top bar and reduced white header height).
    // To expand again, edit the heights on the grid container below (h-16 / md:h-20 / lg:h-24).
    return (
        <header>
            <div className="items-right right flex justify-between bg-[#060357] px-2">
                <Link href="https://www.google.com.mx/maps/place/Ford+Zapata+Pachuca/@20.0775706,-98.7780583,15.62z/data=!4m6!3m5!1s0x85d1a0e90aeef109:0xa374cd507f73452!8m2!3d20.0810678!4d-98.7733602!16s%2Fg%2F1td8zgcx?entry=ttu&g_ep=EgoyMDI1MTEwNS4wIKXMDSoASAFQAw%3D%3D" className="ml-auto text-xs text-wrap text-white hover:underline text to-blue-600">
                    <MapIcon className="inline mr-1" />
                    Blvd. Felipe Ángeles 2307, Venta Prieta, 42083 Pachuca de
                    Soto, Hgo. Mexico
                </Link>
            </div>

            {/*Parte blanca del Header */}
            <div className="bg-white shadow-md justify-center">
                {/* CSS grid para dividir la parte blanca del header */}
                <div className="w-full max-w-[100vw] mx-auto px-[1vw] py-[0.5vh]">
                    {/* Top header */}
                    <div className="flex items-center justify-start mb-[0.5vh]">
                        {/* Logo boton en la parte superior izquierda */}
                        <div className="flex items-start gap-[1vw]">
                            <Link href="#" className="inline-block flex-shrink-0">
                                <img
                                    src={logoFord}
                                    alt="Ford logo"
                                    className="h-[clamp(2rem,2vw,1rem)] w-auto object-contain"
                                />
                            </Link>
                            <span className="text-[clamp(0.65rem,0.75vw,1rem)] text-[#060357] mt-[clamp(0.25rem,0.5vw,0.3rem)] whitespace-nowrap">
                                GRANDES PROMOCIONES Y LAS MEJORES REFACCIONES
                            </span>
                        </div>
                    </div>

                    {/* Bottom header: left (hamburger + add), center (search), right (icons + user) */}
                    <div className="flex items-center justify-between gap-[1vw] min-h-[clamp(2.5rem,4vh,4rem)] m-[clamp(0.25rem,0.5vw,0.5rem)]">
                        {/* Left cluster */}
                        <div className="flex ml-[clamp(2rem,1vw,0.5rem)] items-center gap-[1vw] flex-shrink-0">
                            <IconoHamburger/>
                        </div>
                        <div className="flex max-w-[20vw] max-h-[20vh] ml-[clamp(0.8rem,1vw,0.5rem)] items-center gap-[0.5vw] flex-shrink-0">
                                                        <Link
                                href="#"
                                onClick={() => {
                                    console.info('Se agrego un vehiculo');
                                }}
                                className="inline-flex items-center px-[5vw] py-[1vh] text-[clamp(0.75rem,0.85vw,1.1rem)] whitespace-nowrap"
                            >
                                <DriveEtaIcon className="mr-[0.5vw]" sx={{ color: '#060357', fontSize: 'clamp(2.1rem, 1.5vw, 2rem)' }} />
                                <span className="flex-wrap text-[clamp(1.2rem,0.85vw,1.1rem)] py-[0.5vh]">Agregar Vehiculo</span>
                            </Link>
                        </div>    

                        {/* Center: search takes available space */}
                        <div className="flex-1 max-w-[45vw] mx-[1vw]">
                            <SearchBar />
                        </div>

                        {/* Right cluster: icons and user menu */}
                        <div className="flex items-center gap-[1vw] flex-shrink-0">
                            <Link href="/favoritos" className="p-2 flex items-center justify-center rounded-lg bg-white hover:bg-gray-100 transition-colors relative">
                                <Heart className="w-6 h-6 text-artra-navy" />
                                {wishlistItems.length > 0 && (
                                    <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs font-bold rounded-full flex items-center justify-center">{wishlistItems.length}</span>
                                )}
                            </Link>

                            <Link href="/carrito" className="p-2 flex items-center justify-center rounded-lg bg-white hover:bg-gray-100 transition-colors relative">
                                <ShoppingCart className="w-6 h-6 text-artra-navy"/>
                                {cartItems.length > 0 && (
                                    <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs font-bold rounded-full flex items-center justify-center">{cartItems.length}</span>
                                )}
                            </Link>

                            <UserMenu />
                        </div>
                    </div>
                </div>
            </div>
        </header>
    );
}
