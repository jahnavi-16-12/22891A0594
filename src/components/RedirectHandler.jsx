import React, { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { getOriginalUrl, Log } from '../services/api';

const RedirectHandler = () => {
  const { code } = useParams();

  useEffect(() => {
    (async () => {
      try {
        const data = await getOriginalUrl(code);
        await Log('frontend', 'info', 'redirect', `Redirecting ${code} -> ${data.originalUrl}`);
        if (data && data.originalUrl) {
          window.location.replace(data.originalUrl);
        } else {
          throw new Error('Original URL not found');
        }
      } catch (e) {
        await Log('frontend', 'error', 'redirect', `Failed for ${code}: ${e.message}`);
        alert('Invalid or expired link.');
      }
    })();
  }, [code]);

  return null;
};

export default RedirectHandler;


