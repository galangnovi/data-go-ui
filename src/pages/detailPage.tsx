import { useEffect, useState } from "react";
import { useParams, useSearchParams } from "react-router-dom";
import { api } from "../services/api";
import HorizontalLinearStepper from "../components/detailPage/stepBar";
import DetailInternetData from "../components/detailPage/detailInternetData";
import PaymentInternetData from "../components/detailPage/paymentInternetData";
import SuccessPayment from "../components/detailPage/successPayment";
import { showErrorToast } from "../utility/toastHelper";

interface ProviderType{
    id: string
    provider: string
}

export interface InternetDataDetail{
    content: string
    detail:string
    discPrice:string
    quota:string
    exp:string
    id:string
    label:string
    normalPrice:string
    provider:ProviderType
}

export default function DetailPage(){
    const {id} = useParams()
    const [searchParams] = useSearchParams();
    const [phone, setPhone] = useState("")
    const [page, setPage]= useState(1)

    useEffect(()=>{
        const paramsPhone = searchParams.get("phone");
        setPhone(paramsPhone!)
    },[])
    
    const [data, setData] = useState<InternetDataDetail|null>(null)

    useEffect(()=>{
        const fetch = async()=>{
            try {
                const internetRes = await api.get(`/internetData/${id}`);
                const internet = internetRes.data;

                const providerRes = await api.get(`/provider/${internet.providerId}`);
                const provider = providerRes.data;

                setData({
                ...internet,
                provider
                });
            } catch (error) {
                console.error("Error fetching data:", error);
                showErrorToast("Gagal memuat data paket internet");
            }
        }
        fetch()
    },[])

    if (!data) return <div>Loading...</div>;
    return(
        <div className="pt-3 lg:pt-5 px-4 lg:px-0">
            <HorizontalLinearStepper page={page}/>
            {page === 1 && <DetailInternetData data={data} setPage={setPage} phone={phone}/>}
            {page === 2 && <PaymentInternetData data={data} setPage={setPage} phone={phone}/>}
            {page === 3 && <SuccessPayment setPage={setPage}/>}
        </div>
    )
}