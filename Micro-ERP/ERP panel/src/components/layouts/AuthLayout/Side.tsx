import { cloneElement } from 'react'
import type { CommonProps } from '@/@types/common'
import LanguageSelector from '@/components/template/LanguageSelector'
import { useLocaleStore } from '@/store/localeStore'
import sideImage from "/img/others/Privacy policy-rafiki.png"

type SideProps = CommonProps

const Side = ({ children, ...rest }: SideProps) => {
    const { currentLang } = useLocaleStore((state) => state)
    const dir = currentLang === 'fa' ? 'right-4' : 'left-4';
    return (
        <div className="flex justify-between h-full p-6 bg-white dark:bg-gray-800">
          
            <div className=" flex flex-col justify-center items-center flex-1">
                <div className={`absolute top-4 ${dir}`}>
                <LanguageSelector />
                </div>

                <div className="w-full xl:max-w-[480px] px-2 max-w-[480px]">
                    {children
                        ? cloneElement(children as React.ReactElement, {
                              ...rest,
                          })
                        : null}
                        
                </div>
            </div>
            <div className="py-6 px-2  ml-10 lg:flex flex-col flex-1 justify-between hidden rounded-3xl items-end relative xl:max-w-[520px] 2xl:max-w-[650px]">
                <img
                    src={sideImage}
                    className="absolute h-full w-full top-0 left-0 rounded-3xl"
                />
            </div>
        </div>
    )
}

export default Side
