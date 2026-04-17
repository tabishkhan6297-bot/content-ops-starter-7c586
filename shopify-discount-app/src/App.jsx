import { useState, useEffect } from 'react';
import { AppProvider, Card, Page, Layout, TextField, Button, Banner, Spinner } from '@shopify/polaris';
import enTranslations from '@shopify/polaris/locales/en.json';

function App() {
  const [discountCode, setDiscountCode] = useState('');
  const [discountValue, setDiscountValue] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', content: '' });
  const [appBridge, setAppBridge] = useState(null);

  useEffect(() => {
    // Initialize Shopify App Bridge
    if (window.shopify) {
      const bridge = window.shopify;
      setAppBridge(bridge);
      
      // Subscribe to app events
      bridge.subscribe('APP::READY', () => {
        console.log('App is ready!');
      });
    }
  }, []);

  const handleCreateDiscount = async () => {
    if (!discountCode || !discountValue) {
      setMessage({ type: 'error', content: 'Please fill in all fields' });
      return;
    }

    setLoading(true);
    
    try {
      // Simulate discount creation (in real app, this would call Shopify API)
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // If App Bridge is available, show a toast
      if (appBridge && appBridge.dispatch) {
        appBridge.dispatch({
          type: 'SHOW_TOAST',
          payload: {
            message: `Discount ${discountCode} created successfully!`,
          },
        });
      }
      
      setMessage({ 
        type: 'success', 
        content: `Discount code "${discountCode}" for ${discountValue}% off created successfully!` 
      });
      setDiscountCode('');
      setDiscountValue('');
    } catch (error) {
      setMessage({ type: 'error', content: 'Failed to create discount. Please try again.' });
    } finally {
      setLoading(false);
    }
  };

  const polarisUIComponents = (
    <Page title="Discount Code Generator">
      <Layout>
        <Layout.Section>
          <Banner status="info" title="About this app">
            <p>Create percentage-based discount codes for your Shopify store instantly.</p>
          </Banner>
        </Layout.Section>
        
        <Layout.Section>
          <Card>
            <div style={{ padding: '20px' }}>
              <TextField
                label="Discount Code"
                value={discountCode}
                onChange={setDiscountCode}
                placeholder="e.g., SUMMER20"
                autoComplete="off"
                helpText="The code customers will enter at checkout"
              />
              
              <div style={{ marginTop: '20px' }}>
                <TextField
                  label="Discount Percentage"
                  value={discountValue}
                  onChange={setDiscountValue}
                  placeholder="e.g., 20"
                  type="number"
                  min="1"
                  max="100"
                  suffix="%"
                  helpText="Enter a value between 1 and 100"
                />
              </div>
              
              <div style={{ marginTop: '20px' }}>
                <Button 
                  variant="primary" 
                  onClick={handleCreateDiscount}
                  loading={loading}
                  disabled={loading}
                >
                  {loading ? 'Creating...' : 'Create Discount'}
                </Button>
              </div>
              
              {message.content && (
                <div style={{ marginTop: '20px' }}>
                  <Banner status={message.type === 'success' ? 'success' : 'critical'}>
                    <p>{message.content}</p>
                  </Banner>
                </div>
              )}
            </div>
          </Card>
        </Layout.Section>
        
        <Layout.Section>
          <Card title="How it works">
            <div style={{ padding: '20px' }}>
              <ol style={{ paddingLeft: '20px', lineHeight: '1.8' }}>
                <li>Enter a unique discount code name</li>
                <li>Specify the percentage discount (1-100%)</li>
                <li>Click "Create Discount" to generate the code</li>
                <li>The discount will be available in your Shopify admin</li>
              </ol>
            </div>
          </Card>
        </Layout.Section>
      </Layout>
    </Page>
  );

  return (
    <AppProvider i18n={enTranslations}>
      {polarisUIComponents}
    </AppProvider>
  );
}

export default App;
