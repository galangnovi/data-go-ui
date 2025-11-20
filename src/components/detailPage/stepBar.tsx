
import Stepper from '@mui/material/Stepper';
import Step from '@mui/material/Step';
import StepLabel from '@mui/material/StepLabel';

const steps = ['Pemesanan', 'Pembayaran', 'Pesanan Berhasil Diproses'];

export default function HorizontalLinearStepper({page}:{page:number}) {

  return (
    <div className='bg-white/50 p-5 rounded-xl      '>
        <Stepper activeStep={page} alternativeLabel>
        {steps.map((label) => (
            <Step key={label}>
            <StepLabel className='font-bold! text-xl!'>{label}</StepLabel>
            </Step>
        ))}
        </Stepper>
    </div>
  );
}