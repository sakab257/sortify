import Image from 'next/image'
import React from 'react'

const Header = () => {
    return (
            <header className="mb-8">
                <div className="neo-card p-6">
                <div className="flex items-center justify-between">
                    <div className='w-full flex flex-col items-center md:w-fit md:block'>
                        <h1 className="text-2xl md:text-3xl font-bold font-mono text-[#00ff41] text-glow tracking-wider flex items-center gap-2">
                            {/* <Image src={'/sortify.png'} alt='logo' width={75} height={75}/> */}
                            <span className="text-5xl">{'>'}</span>
                            <span className="glitch text-6xl" data-text="SORTIFY">SORTIFY</span>
                            <span className="text-5xl typing-cursor">_</span>
                        </h1>
                        <p className="text-sm font-mono text-[#666] mt-1">
                            Visualisation interactive des algorithmes de tri
                        </p>
                    </div>
                    <div className="hidden md:flex items-center gap-2 text-xs font-mono text-[#666]">
                        <span className="inline-block w-2 h-2 rounded-full bg-[#00ff41] animate-pulse" />
                        <span>EN LIGNE</span>
                    </div>
                </div>
                </div>
            </header>
    )
}

export default Header