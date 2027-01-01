import {test} from 'node:test';
import assert from 'node:assert/strict';
import {activeTurn} from './turn.js';
test('Only short-lived Xirsys TURN entries, no static secrets or unrelated destinations',()=>{
 const t=Date.now();
 const url='turns:us-turn1.xirsys.com:443?transport=tcp';
 const ticket={expiresAt:t+140000,servers:[{username:'temp',credential:'demo',secret:'omit',urls:[url,'turn:another.example.org','turn:a.xirsys.net.example.com','stun:a.xirsys.net']}]};
 assert.deepEqual(activeTurn(ticket,t),[{username:'temp',credential:'demo',urls:[url]}]);
 for(const expiresAt of [null,t-1,t+5000,t+610000])assert.deepEqual(activeTurn({...ticket,expiresAt},t),[]);
 assert.deepEqual(activeTurn(null),[]);
 assert.deepEqual(activeTurn({...ticket,servers:[{urls:url}]}),[]);
});
import {packOffer,unpackOffer,splitCandidates} from './turn.js';
test('only the short-lived lease reaches accepted guest, direct mode shares nothing',()=>{
 const t={expiresAt:Date.now()+140000,secret:'dontsend',servers:[{urls:'turn:fr-turn2.xirsys.com:443',username:'temp',credential:'temporary',key:'dontsend'}]};
 const sdp='v=0\r\nm=application 9 UDP/DTLS/SCTP webrtc-datachannel\r\na=candidate:1 1 udp 123 192.0.2.1 1234 typ host\r\na=candidate:2 1 udp 50 192.0.2.2 4567 typ relay raddr 0.0.0.0 rport 0\r\na=end-of-candidates\r\n';
 assert.equal(packOffer(sdp,t,'direct'),sdp);
 const packed=packOffer(sdp,t,'auto');
 assert(!packed.includes('dontsend'));
 const offer=unpackOffer(packed);
 assert.equal(offer.sdp,sdp);assert.equal(activeTurn(offer.ticket).length,1);
 const {sdp:direct,later}=splitCandidates(sdp);
 assert(!direct.includes(' typ relay '));assert(!direct.includes('end-of-candidates'));
 assert.equal(later.length,1);assert.equal(later[0].sdpMLineIndex,0);
 assert.equal(splitCandidates(sdp.replace(/a=candidate:1.*\r\n/,'')).later.length,0);
});
