import OracleWmsService from '@/components/service/OracleWmsService';
import './oracle-wms.css';

export const metadata = {
  title: 'Oracle Warehouse Management System (WMS) · Skyreon',
  description: 'Oracle WMS consulting, implementation, integration, and warehouse operations.',
};

export default function OracleWmsPage() {
  return <OracleWmsService />;
}

