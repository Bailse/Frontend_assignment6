
import Image from "next/image";
import TopMenuItem from "./TopMenuItem";


export default function TopMenu(){
    return(

        <div className="h-[50px] bg-white  z-30 border-t border-b border-gray-300 flex flex-row items-center justify-end">
                <TopMenuItem pageRef="/booking" title="Booking"></TopMenuItem>
            <div className="relative h-[50px] w-[70px] ">
            <Image src={'/img/logo.png'}
                alt="logo"
                fill
                className="object-contain "
                ></Image>
                </div>
        </div>


    );
}