import './globals.css';import type {Metadata} from 'next';
export const metadata:Metadata={title:'Krikbuzz Live — Cricket, in real time',description:'Live cricket scores, predictions, fan chat and AI match insights.',manifest:'/manifest.json',themeColor:'#080d18'};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}
