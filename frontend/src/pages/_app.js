import '@/styles/globals.css';
import 'react-toastify/dist/ReactToastify.css';
import { ToastContainer } from 'react-toastify';
import AuthGuard from '../components/AuthGuard';
import Layout from '../components/Layout';

export default function App({ Component, pageProps }) {
    return (
        <AuthGuard>
            <Layout>
                <Component {...pageProps} />
            </Layout>
            <ToastContainer position="top-right" autoClose={3000} />
        </AuthGuard>
    );
}
