import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import { useEffect, useState } from 'react';
import { api } from '../../services/api';
import { Zap } from 'lucide-react';
import { showErrorToast } from '../../utility/toastHelper';


interface InternetData {
  id: string
  providerId: string
  label: string
  normalPrice: string
  quota:string
  discPrice:string
  content: string
  detail: string
  exp: string
}

interface ProviderType {
  id: string
  harga: string
  provider: string
  internetData: InternetData[]
}

interface InternetWithProvider {
  id: string
  providerId: string
  label: string
  normalPrice: string
  discPrice:string
  content: string
  exp: string
  detail: string
  provider: string
  quota:string
}

interface MediaCardProps{
    content: string
    handleClick:(id:string)=>void
}

export default function MediaCard({content, handleClick}:MediaCardProps) {
    const [provider, setProvider] = useState<InternetWithProvider[]>([])
    const [display, setDisplay] = useState<InternetWithProvider[]>([])

    useEffect(()=>{
        const fetch = async ()=>{
            try {
                const res = await api.get("/provider?_embed=internetData")
                const providers:ProviderType[] = res.data
                const allInternet = providers.flatMap(p =>
                    p.internetData.map(data => ({
                        ...data,
                        provider: p.provider
                    }))
                );
                console.log("allprofider",allInternet)
                setProvider(allInternet)
            } catch (error) {
                console.error("Error fetching providers:", error);
                showErrorToast("Gagal memuat data provider");
            }
        }
        fetch()
    },[])

    useEffect(() => {
    if (!provider || provider.length === 0) return;

    if (content === "all") {
        setDisplay(provider);
    } else {
        const filtered = provider.filter(
            (p) => p.provider.toLowerCase() === content.toLowerCase()
        );
        setDisplay(filtered);
    }

}, [content, provider]);


const parseDetail = (detail: string) => {
  return detail
    .split(",")
    .map(item => {
      const [label, value] = item.split(":");
      return { label: label.trim(), value: value.trim() };
    });
};



  return (
    <div className='mt-5 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4'>
        {display.map(n => {
            return(
                <div key={n.id} onClick={()=>handleClick(n.id)}>
                <Card  sx={{ maxWidth: 345 }} className='relative rounded-xl! hover:cursor-pointer hover:shadow-2xl hover:-translate-y-1 transition-all duration-300hover:border-red-400/70'>
                        <div className="absolute top-0 right-0 bg-linear-30 bg-orange-500 text-primary-foreground px-3 py-1 text-xs font-semibold rounded-bl-lg flex items-center gap-1">
                        <Zap className="h-3 w-3 text-white"/>
                        <span className='text-xm text-white'>Popular</span>
                        </div>

                <CardMedia
                    component="div"
                    className={`w-full h-20 flex justify-center items-center pt-3 ${
                        n.provider==="telkomsel" ? "bg-red-200" : 
                        n.provider === "indosat" ? "bg-yellow-600" : 
                        n.provider === "axis" ? "bg-purple-600" : 
                        n.provider === "tri" ? "bg-red-300" : 
                        n.provider === "xl" ? "bg-blue-600" :
                        n.provider ==="smartfren" ? "bg-orange-600": ""}`}
                >
                    <img src={`/provider/${n.provider==="telkomsel" ? "telkomsel-logo.png" : 
                        n.provider === "indosat" ? "indosat-logo.png" : 
                        n.provider === "axis" ? "axis-logo.png" : 
                        n.provider === "tri" ? "tri-logo.svg" : 
                        n.provider === "xl" ? "xl-logo.png" :
                        n.provider ==="smartfren" ? "smartfren-logo.png": ""}`} 
                        className='h-15 mx-auto'
                        alt="" />
                    
                </CardMedia>
                <CardContent className='flex flex-col justify-between'>
                    <span className='text-5xl font-extrabold mb-7 mt-4'>{n.quota}</span>
                    <Typography gutterBottom variant="h5" component="div" className='font-bold!'>
                    {n.label}
                    </Typography>
                    <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                    {n.content}
                    </Typography>
                   
                    <div className="mt-6 space-y-1 font-bold text-sm">
                    {parseDetail(n.detail).map((d, i) => (
                        <div key={i} className="flex justify-between">
                        <span className='font-bold'>{d.label}:</span>
                        <span className='font-bold'>{d.value}</span>
                        </div>
                    ))}
                    </div>
                    <div className='flex mt-6'>
                        <div className="mt-2 w-1/2 flex flex-col justify-start space-y-1 text-xl font-bold">
                            <span className={`text-sm line-through! font-medium ${n.normalPrice===n.discPrice && "hidden"}`}>Rp.{n.normalPrice},-</span>
                            <span>Rp.{n.discPrice},-</span>
                        </div>
                        <div className="mt-4 w-1/2 flex justify-end space-y-1 text-xl font-bold">
                            <span>{n.exp}</span>
                        </div>
                    </div>
                </CardContent>
                </Card>
                </div>
                
            )
    })}
    </div>
    
    
  );
}