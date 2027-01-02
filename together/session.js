/* Firebase persistence adapter for the pinned SDK. The webview port changes
   every launch. Use the native profile store, never localStorage or a password. */
export function sessionStore(config) {
  const token=document.querySelector('meta[name="riven-token"]')?.content;
  async function request(op,user) {
    const r=await fetch('/api/together/session',{method:'POST',cache:'no-store',
      headers:{'X-Riven-Token':token,'Content-Type':'application/json'},
      body:JSON.stringify({op,user})});
    if(!r.ok)throw Error('session-store');
    return r.json();
  }
  return class ProfileSession {
    static type='LOCAL';
    type='LOCAL';
    async _isAvailable(){return !!token}
    async _get(key){
      if(!key.startsWith('firebase:authUser:'))return null;
      const value=await request('load');
      return value?.apiKey===config.apiKey && value.appName==='together'?value:null;
    }
    async _set(key,user){
      if(key.startsWith('firebase:authUser:'))await request('save',user);
    }
    async _remove(key){
      if(key.startsWith('firebase:authUser:'))await request('clear');
    }
    _addListener(){}
    _removeListener(){}
  };
}
