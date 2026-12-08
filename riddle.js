// Descriptografia em tempo de execução via Web Crypto API (AES-GCM 256 bits)
// Cofre embutido (sem fetch) para funcionar em file:/// (offline)
const vault = ["5b57db7e19da87344119734432403a439b9be2ce9313fa40e34d10d297d872401bc614fe76d5","63cb75c1e4cf93fb263608f6848631c65a48e32f3f3e11ce55bc830787917cdcacdf637be6","f96220d4b8289caab3b4d12aa140f2a68f6bc8b51d0b95ddc82ae4ba413365cdfe2ae5103468","280e65d313de870de4e77c85749aa78273664fcf3769da0936b14d701a0fc7e0845552fddf37","2aadb9b84749924991a2ec887502e58b69b13223b51ef1e5bd1f7d87a2ac90cbb721946e1b816b","b16347fcd7fc48cef9070918c885bf93b633b18bc233ce61b02dbd12e647f95572232e85b3013c26","7f1e5e12680886745438fb59920ef9eab40accd860e18cb597153a4f62713e49a6e3a2852cf2fb","67b5f2bfa71d0d8c6835372d8e4ffe3d6ced5d43c5b1e11157ea1d4405b285b5c563031af5","7efe6401e867a2d2e989e3e96553cd7dfc34e518c85aa47866dcb37bc66810fd2a7bb8f4","14f7e121594155b836366ace75339ff75e9fa2c912abb34f7424ca8a5dbfb7451e8960025e","44ec0871ebdbf761c89673cf313f0f3a08797fb75e6db53c5f1fcf86a4975c1548c11a638412","aaebc22c44e4713cddf02862fb98ba80a3165e6b608eb67e4d460394fbb9086a00a4319ba339c12c","cbea505d67bf3f560b7331003f6f03a173aa3fe1c8b48c4c5cd7b23ff6f406eac291a5665ac5","4a06beb8395ede7fd385b4f50160bdbfa74e6f8f2b1eeedbb92fb59108f39f45e1ac1566250f","fe7b74b3117f3e121f20407efd5fe854cf7d64ce4786a508ea276fec4dd6e4cd99473ee10b55e93d","cde4d993a681d9534aab7b32c46c15d65a9fa4f70dcee91e7730730595c3eae4edecaf36e11fce50","95fa5f3223fb92cc003d3f42d93194d21b3141abd7afcb1ad44ad0dd56e80113afbd9e411868d2f1","d85d86a91f2a95c59b908055b7e6738ddb4cf5607cffea5949906aaf802627c29269a9797637024bb8","5fd5bd71c4db6f313d82fea85109f22221c78478aa4e8197008101c7e982318ba777fceeafb2","316136f7e5040397a12a15485bac2f208e0d844166fb77becbae43981f2dea483bff4ae0ba","d0774c94f167e2afca0f6674217072bc4cebdca11573f1e9510ebae5405e4e0b9bf987ab4a110fa15b","16bd66ab6ad98f6b316a2733ad37ab8bdcc3c45037ff3e083ba9f23ca0d46f6fa2c98ebaee37bef0afb8","a8358d976a3473fba4b772e5b76c9c97fb4dc783f54a22769a2b39ba30ec7d90572145a2c0c4","fe6646f23a135fd07fb958708759ea34711d549fef5ef8170492bf371d5b6d6387a460650fa3b38f6d","7c10d61d86ba81c6b096f52cdb732e788dafde8a250869a54b3c04e8d6133189c260a4b52b64f2","d889bc443e0fa6b33236481ff920c5ed532cb48902cd8233f22ef10c71dbc048062f5b59a2f846e918","7751abda9840802b04e0c4a65e7f515978af4c2997fda7fbc7d7c8c36ccb4ce5b047b512","5a7ad2c23552acafee405e41a0fb8f1aa16db40d2cb4676a4f85bdd232c2ac069e9b0722da31","ac5e50a22a576e86a53fc6de2227ce3411221e12fcc05708d2cbf25f870d7257e9695077c436ac94","f10dd032816375ebc3cde0c124d1148c318cffb653fcc3242885ea49aabca4fe8d0029a0cc","69fbbdce297efc3419fdd641252f2df94888eb676d59acb897c9b0833c2924b24d06ac282d","22d3f566e0b81cbd8482c1c4de7336ce9e79ee1c6450a4a1be10abd2389fe773d02509f315bc5d307955","8e1c2ec8880f43b98ebedf6727bc6c51d31b31347f421d5a6879ef013460fa22da4fde024014","460a15a7c52338428aec551fd1914794793cdcec41260a7ed4ca977c1518debc0890555a3542","9c5426c6c7c8ea682783f443c8b9bb08c7944d323eb88ac836687e9bd121ae51dd267459f0","52c6bc2c8a83447446f26492eb42dc85e4358040b58cb10478af02850d6b718231f5485b9cecdde4","16d368b942e0cb306accf5c07c756d2f78c06140f8315e0c1eb819c9f2b1fcbd95652f5df98940","89ee86df38ce29c576851621e8c8587be4ce4819808e84c824bde8fb69060ec7b07273af49","80cc7f499676dddf58495943520431dc6662e89ad8ff0ebf9faff81cfab48ad19678d339e43d80a6","e236930ad43579da2e0d0e2a5fb86ffba762c7d695a8bb903362861842561b07eaa28bb7dd44","4d3ff6026244687a47edde69c44cb142c4c4bcd138bd06a1768d2ad1976d7875b04b1956ccab3a","3d4c432f7efd28562ec88ee85149dc17701c7d70ba36f8939d51e63614373de5bae21afbc4aa65","81068c39e9ed01ff702b162347a5923ee301297343074e878a4bcfefda48ca9916055b5ab7826caf","f719db361f58bdf14f1a81ba7b5f2849d09833867a8e9bd40316f2343f15ae6346477d8542cc","e267043eed4dcad806dd2d0c6f30f5f3ff31be6a6825ece1528397a7ad57dd8b1ac4fd0e3dab5335","53e10193950015106002a91091f2f2404c385aec0575092a78188f63a7e0a32eac77a5bf69d069","2676165a10ff9350837672d2c1e17dded9376e7b3d315c47fd9334394ef039ceb5501a893e672ce3","04f2bee931b09a2933555d8bf742c4a765c14b5fbbbc6eb426effca46ffe0ee768d41409f80a57","e4cc5216bf98bcfa338d40cc80cbfff615a508bf010309fb02088fb0c718674582d110dd336fb6","7fe40a56f8c58a35fe4f3c6cf86a11178962508dfaa23bd6b979379952a228dfc835900e0d13f433c65f","56c50d50ff09cf324b42b3e205d7f663bd8cf9d82d9d33f6e61c3972179db361fe734de22d8878","930deb006f4455c64d18d71a22a39c53e93e6312223867e9ef36c942349525cccb577d04cf36","a01f03f7d459e90f0d2e05d1b72b3b847f9132d813db2523dab95035c3f7a98022ecce0ae3cd7d","2e64477381a1f9fec82574e571f7b40f14e2f4a60a36703790e395ffafa3df34c9d679e9e34d","271fae4cdfacf38936009a0107873292f1c579b8d659c2e77673662010d66020e46ef0c1a21f39ed","2cd79c0306315fe4174b9d5bf256cb1748ad93f64fc6f5ce13399b4d4ee47eb3b01d695a","532979b6d74c6ca730db7a4fde22f625c560172d054a1e7f69586f3cdc4f5aa3a559d333668c","b662ce37d673610adb915fff1c74d3887f75f9096e022ebe169e3298b489e3113818037a2dd52f","cf9ec61632e82e6c07e3773a46e84524d93f00036c51996676c7737f89a2710b27aefc95764b3d0f","459aa3e020cfb826b7982338975aca62fb73ba80c72507ce7b7bbbb1d3cb10abc207e0bcc309","30e092b9b5416145565d597f997404089eaae3fe9fd8037c2f6f075c52dbe48792ae70deb8f57fa4","d67e7c94627a10ba2d7621d3e177701a888a589a74fc29e71a5d2cf13ed84df5befac6db7e29","9c9cdd4aa24cc875af148c74bc990aafaa85e04dd8be131ec91a2a4e51e23393a232d232cfb40e","2f22ba0c4a4457c1bddca5f4d1c9833895d883e9950e53313f1905c7f06328b86685d6108cd5","2cada5146161cb3dc6ad36a55795939ce5f5f0427de4bd925eb19ac6758550d1b1278ba82119899f61","9b4e08734fb4619fd7bf8484eaeb1ad52079572a17cff0937c7e2acc3f5c553add4502c719a00ff687","1b12ebdac7c42c98fb118cfef1424b61f0bc2ca9ce28c413dfbc585351129db472ad3f2461de13c32251ff","92e83ebde454b1ca75344531551c544baacf951e2b0144e1362f569c8a9118a158464828d4","fe3d5eb20c56bc4eef8b0e6b0332a81d1dbc5403881bbc8f9fcc6288b4399a2b4afd765f8bf9","ab05ad9153b5267bf8a17a04ec5b916a9f6250abcb1982a51406d855bacf4466b3d38cd99aaa","2c45fd39ca5b718cffcb90956b713946c9d36a379cbaa01a88d068aaeaf1ab6b42a3dbd0946ba77d81","77ba38a15591ec566972bdd08fa9d4c1a2a156d37429a41558fa6c4120455f048f973bafe731da0e","26f1b3b32863527028fba08a1b351ed28dea4e15d543988dfc9b0a870fa4f908dffc567d7d4ccd6b1d","e147263cb9bafef1eacaae6ec55e7c0edc3cc8869fcf022526ed36b079e22216cdfbb213b1d3a0","7213acb8687f26801e4d83cb7706d4deb28b269377ee4fe67e6f852dd365edfe424719aa2c","41ab29c140d6762e1710da418d4bb7b9f8209cce0e7bed1e4f2d92f8143f40018ef3bca3c9de1e1a7f","1a9312765a9c2dcb3d053521627789a94fba3c7ac1035fdc0437b6011ecdb35572bdac99c300d709","5142bc5323d400cbbbbd7f1f4bde019247d0c7b6bdfdc5223dee4e7a40d389f62247030399c5b6efe594","701805d62312749a2c83e3b5467963e3f0bef5ff71e2f4472cd7668f9cc7d6a4f946f702e8b5cf8894","1792944f84345c3bc91976ac7491e05785f6726f8ec4da8041d8fb70aeb52273412e10001e89cd","9f5f2993c2b37fa22a170a4565fa310e553429e7c491a6c5659054bdd729988d8cb1c34119","3e6dac919cda9ce0a1b911604e3ff21dc3324d1874d2e6a4d1c21118d90f02e5996cb6e7b88d0e","4f294ed9678d9bc866166839c1d3b41484c06837177a949418e5ab18a231af3cfadd26896ee6609a","8a969d9174e0c9f3b5e1dd95857576d8863fadd532a841d615fbd83474f1ba42b0bc7072d42cfb","f558330014afd9c0511793cf5c8101c65a24dc0f951919c532b71e167fd3debaa699a30c158f","3d73203e990cfaf8a91415bdb842c80a670793befbd36dc173665927ea97d01bd1db1c4185bd","455ea7a0908e3f3fa117513fe8c8ef69f5cb555604fccb17c19f09f144a8587307f263a6773ff9","aa45bcea6c1868d5888998e2554057bca0613d0e22b0728ee2c8fe613d03b95d34d82c8809","72ac7a34a613e44537c6cf966c509812fe05b70add43b5038e2e20572dd1a08388f1681a8b","00459518306ab464260484c7e0a9ab4f36f3de0c8c6923d14dae9d31d330f10e67f7354e14c7","7e2ac065c15064d23216d4e100e735dd771e99e2c8445d92bc5087cffb005661bd90898ea8ae0b","efcd3b6b6d3371fc4efa1e254ed857ab4962af0fd5e67016270358755927a9331003ad7e56ef","184d3b527ad83023fd0e11e94757cc1153236be942e66aada029097f566a90e0c838e019cc03","11c275730d47433d2da96c0964e545e4f8ec2313b25f83d801afd96fd18fe60629002abd02c0339c","eef9dc9126c13c47e9d2d3b57145b1b80b76b8fc6719a7ea7a24b890eb921a6c849878064334d931","40fc2ddd1e0964f5e315786dc005b3e9d83c25dd14f614bfdd0947a357f56948606a3734153920c7501c","db2d7ad6075236ff7ae732abd2ee241044c1f78a737ba0d8762e796e91d99be4ff0452899ea7b080af5e","71d8fbd9b36f34a1ae66f692beb28602f9facd7d2e8cce969cce623f3d439fc74a886fcff12b8f15e0f3","3fcc22e0e0f3ec19d01d28c7eb47e5f8a34e471cc4ed4c49d13d2f4ddd7d5359661b939667fe7cd1aa","f3f1f006f13af09e82590795a89c3ae723d420607d66c252df1a688a5c2a0b4fe048b4d45de83b0a35d1c93eb16279a284"];

// Fallback em JS puro (SHA-256 + AES-256-GCM) para contextos sem WebCrypto,
// que acontece em HTTP fora do localhost (ex.: IP da rede local 192.168.x.x
// acessado pelo celular), pois esses contextos não são "secure context" e
// crypto.subtle fica indisponível. Em HTTPS/localhost a WebCrypto é usada.
// No fallback a etiqueta GCM não é conferida: senha errada gera texto que não
// termina em ".html" (ou UTF-8 inválido) e é rejeitado por quem chama.
function _enigmaxSha256(bytes) {
    function primeirosPrimos(n) {
        var p = [], c = 2;
        while (p.length < n) {
            var ehPrimo = true;
            for (var i = 2; i * i <= c; i++) { if (c % i === 0) { ehPrimo = false; break; } }
            if (ehPrimo) p.push(c);
            c++;
        }
        return p;
    }
    var primos = primeirosPrimos(64);
    var K = primos.map(function (p) { return Math.floor((Math.cbrt(p) % 1) * 4294967296) >>> 0; });
    var H = primos.slice(0, 8).map(function (p) { return Math.floor((Math.sqrt(p) % 1) * 4294967296) >>> 0; });
    function rotr(x, n) { return (x >>> n) | (x << (32 - n)); }
    var total = Math.ceil((bytes.length + 9) / 64) * 64;
    var msg = new Uint8Array(total);
    msg.set(bytes);
    msg[bytes.length] = 0x80;
    var dv = new DataView(msg.buffer);
    dv.setUint32(total - 4, (bytes.length * 8) >>> 0);
    dv.setUint32(total - 8, Math.floor(bytes.length / 536870912));
    var w = new Array(64);
    for (var off = 0; off < total; off += 64) {
        for (var t = 0; t < 16; t++) w[t] = dv.getUint32(off + t * 4);
        for (t = 16; t < 64; t++) {
            var s0 = rotr(w[t - 15], 7) ^ rotr(w[t - 15], 18) ^ (w[t - 15] >>> 3);
            var s1 = rotr(w[t - 2], 17) ^ rotr(w[t - 2], 19) ^ (w[t - 2] >>> 10);
            w[t] = (w[t - 16] + s0 + w[t - 7] + s1) | 0;
        }
        var a = H[0], b = H[1], c = H[2], d = H[3], e = H[4], f = H[5], g = H[6], h = H[7];
        for (t = 0; t < 64; t++) {
            var S1 = rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25);
            var ch = (e & f) ^ (~e & g);
            var temp1 = (h + S1 + ch + K[t] + w[t]) | 0;
            var S0 = rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22);
            var maj = (a & b) ^ (a & c) ^ (b & c);
            var temp2 = (S0 + maj) | 0;
            h = g; g = f; f = e; e = (d + temp1) | 0;
            d = c; c = b; b = a; a = (temp1 + temp2) | 0;
        }
        H[0] = (H[0] + a) | 0; H[1] = (H[1] + b) | 0; H[2] = (H[2] + c) | 0; H[3] = (H[3] + d) | 0;
        H[4] = (H[4] + e) | 0; H[5] = (H[5] + f) | 0; H[6] = (H[6] + g) | 0; H[7] = (H[7] + h) | 0;
    }
    var out = new Uint8Array(32);
    var odv = new DataView(out.buffer);
    for (var i = 0; i < 8; i++) odv.setUint32(i * 4, H[i] >>> 0);
    return out;
}

function _enigmaxAesGcmDecrypt(keyBytes, ivBytes, dataBytes, tagBytes) {
    function gfMul(a, b) {
        var r = 0;
        while (b) {
            if (b & 1) r ^= a;
            var hi = a & 0x80;
            a = (a << 1) & 0xff;
            if (hi) a ^= 0x1b;
            b >>= 1;
        }
        return r;
    }
    // S-box do AES gerada: inverso multiplicativo em GF(2^8) + transformação afim
    var SBOX = new Array(256);
    for (var i = 0; i < 256; i++) {
        var inv = 0;
        if (i !== 0) { for (var j = 1; j < 256; j++) { if (gfMul(i, j) === 1) { inv = j; break; } } }
        var s = inv;
        s ^= ((inv << 1) | (inv >> 7)) & 0xff;
        s ^= ((inv << 2) | (inv >> 6)) & 0xff;
        s ^= ((inv << 3) | (inv >> 5)) & 0xff;
        s ^= ((inv << 4) | (inv >> 4)) & 0xff;
        SBOX[i] = (s ^ 0x63) & 0xff;
    }
    // Expansão de chave AES-256 (Nk=8, Nr=14)
    var Nk = 8, Nr = 14;
    var w = [];
    for (i = 0; i < Nk * 4; i++) w.push(keyBytes[i]);
    var rcon = 1;
    for (var word = Nk; word < 4 * (Nr + 1); word++) {
        var t = [w[(word - 1) * 4], w[(word - 1) * 4 + 1], w[(word - 1) * 4 + 2], w[(word - 1) * 4 + 3]];
        if (word % Nk === 0) {
            t = [SBOX[t[1]] ^ rcon, SBOX[t[2]], SBOX[t[3]], SBOX[t[0]]];
            rcon = gfMul(rcon, 2);
        } else if (word % Nk === 4) {
            t = [SBOX[t[0]], SBOX[t[1]], SBOX[t[2]], SBOX[t[3]]];
        }
        for (i = 0; i < 4; i++) w[word * 4 + i] = w[(word - Nk) * 4 + i] ^ t[i];
    }
    function encryptBlock(input) {
        var st = [];
        for (var k = 0; k < 16; k++) st[k] = input[k];
        function addRound(round) { for (var k = 0; k < 16; k++) st[k] ^= w[round * 16 + k]; }
        function subBytes() { for (var k = 0; k < 16; k++) st[k] = SBOX[st[k]]; }
        function shiftRows() {
            var tmp;
            tmp = st[1]; st[1] = st[5]; st[5] = st[9]; st[9] = st[13]; st[13] = tmp;
            tmp = st[2]; st[2] = st[10]; st[10] = tmp;
            tmp = st[6]; st[6] = st[14]; st[14] = tmp;
            tmp = st[15]; st[15] = st[11]; st[11] = st[7]; st[7] = st[3]; st[3] = tmp;
        }
        function xtime(x) { return ((x << 1) ^ ((x & 0x80) ? 0x1b : 0)) & 0xff; }
        function mixColumns() {
            for (var c = 0; c < 4; c++) {
                var a0 = st[c * 4], a1 = st[c * 4 + 1], a2 = st[c * 4 + 2], a3 = st[c * 4 + 3];
                var x0 = xtime(a0), x1 = xtime(a1), x2 = xtime(a2), x3 = xtime(a3);
                st[c * 4] = x0 ^ (x1 ^ a1) ^ a2 ^ a3;
                st[c * 4 + 1] = a0 ^ x1 ^ (x2 ^ a2) ^ a3;
                st[c * 4 + 2] = a0 ^ a1 ^ x2 ^ (x3 ^ a3);
                st[c * 4 + 3] = (x0 ^ a0) ^ a1 ^ a2 ^ x3;
            }
        }
        addRound(0);
        for (var round = 1; round < Nr; round++) { subBytes(); shiftRows(); mixColumns(); addRound(round); }
        subBytes(); shiftRows(); addRound(Nr);
        return st;
    }
    // GCM em modo contador: J0 = IV(12 bytes) || 0x00000001; 1º bloco usa J0+1
    var out = new Uint8Array(dataBytes.length);
    var counter = new Array(16);
    for (i = 0; i < 12; i++) counter[i] = ivBytes[i];
    counter[12] = 0; counter[13] = 0; counter[14] = 0; counter[15] = 2;
    for (var offset = 0; offset < dataBytes.length; offset += 16) {
        var ks = encryptBlock(counter);
        var n = Math.min(16, dataBytes.length - offset);
        for (i = 0; i < n; i++) out[offset + i] = dataBytes[offset + i] ^ ks[i];
        var c32 = ((counter[12] << 24) | (counter[13] << 16) | (counter[14] << 8) | counter[15]) >>> 0;
        c32 = (c32 + 1) >>> 0;
        counter[12] = (c32 >>> 24) & 0xff; counter[13] = (c32 >>> 16) & 0xff;
        counter[14] = (c32 >>> 8) & 0xff; counter[15] = c32 & 0xff;
    }
    // Verificação da etiqueta GCM (GHASH): autentica os dados, como a WebCrypto faz
    if (!tagBytes || tagBytes.length !== 16) return null;
    var H = _palavras(encryptBlock([0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]), 0);
    function _mul128(x, y) {
        var z = [0, 0, 0, 0];
        var v = [y[0] >>> 0, y[1] >>> 0, y[2] >>> 0, y[3] >>> 0];
        for (var bit = 0; bit < 128; bit++) {
            if ((x[bit >> 5] >>> (31 - (bit & 31))) & 1) {
                z[0] ^= v[0]; z[1] ^= v[1]; z[2] ^= v[2]; z[3] ^= v[3];
            }
            var lsb = v[3] & 1;
            v[3] = ((v[3] >>> 1) | ((v[2] & 1) << 31)) >>> 0;
            v[2] = ((v[2] >>> 1) | ((v[1] & 1) << 31)) >>> 0;
            v[1] = ((v[1] >>> 1) | ((v[0] & 1) << 31)) >>> 0;
            v[0] = (v[0] >>> 1) >>> 0;
            if (lsb) v[0] = (v[0] ^ 0xe1000000) >>> 0;
        }
        return z;
    }
    function _palavras(bytes, off) {
        return [((bytes[off] << 24) | (bytes[off+1] << 16) | (bytes[off+2] << 8) | bytes[off+3]) >>> 0,
                ((bytes[off+4] << 24) | (bytes[off+5] << 16) | (bytes[off+6] << 8) | bytes[off+7]) >>> 0,
                ((bytes[off+8] << 24) | (bytes[off+9] << 16) | (bytes[off+10] << 8) | bytes[off+11]) >>> 0,
                ((bytes[off+12] << 24) | (bytes[off+13] << 16) | (bytes[off+14] << 8) | bytes[off+15]) >>> 0];
    }
    var X = [0, 0, 0, 0];
    var totalBlocos = Math.ceil(dataBytes.length / 16) * 16;
    for (var off = 0; off < totalBlocos; off += 16) {
        var bloco = new Uint8Array(16);
        for (var k = 0; k < 16 && off + k < dataBytes.length; k++) bloco[k] = dataBytes[off + k];
        var wb = _palavras(bloco, 0);
        X = _mul128([X[0] ^ wb[0], X[1] ^ wb[1], X[2] ^ wb[2], X[3] ^ wb[3]], H);
    }
    var lenBits = dataBytes.length * 8;
    var lenBloco = [0, 0, Math.floor(lenBits / 4294967296) >>> 0, lenBits >>> 0];
    X = _mul128([X[0] ^ lenBloco[0], X[1] ^ lenBloco[1], X[2] ^ lenBloco[2], X[3] ^ lenBloco[3]], H);
    var j0 = [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1];
    for (var q = 0; q < 12; q++) j0[q] = ivBytes[q];
    var mascara = _palavras(encryptBlock(j0), 0);
    var tagFinal = [X[0] ^ mascara[0], X[1] ^ mascara[1], X[2] ^ mascara[2], X[3] ^ mascara[3]];
    var tagOk = true;
    for (var t = 0; t < 16; t++) {
        var esperado = (tagFinal[t >> 2] >>> (24 - (t & 3) * 8)) & 0xff;
        if (esperado !== tagBytes[t]) tagOk = false;
    }
    return tagOk ? out : null;
}

async function decryptPayload(password, hexPayload) {
    try {
        const ivHex = hexPayload.slice(0, 24);
        const tagHex = hexPayload.slice(24, 56);
        const dataHex = hexPayload.slice(56);

        const iv = new Uint8Array(ivHex.match(/.{1,2}/g).map(byte => parseInt(byte, 16)));
        const tag = new Uint8Array(tagHex.match(/.{1,2}/g).map(byte => parseInt(byte, 16)));
        const data = new Uint8Array(dataHex.match(/.{1,2}/g).map(byte => parseInt(byte, 16)));

        const combined = new Uint8Array(data.length + tag.length);
        combined.set(data);
        combined.set(tag, data.length);

        const encoder = new TextEncoder();

        if (window.crypto && crypto.subtle) {
            const keyMaterial = await crypto.subtle.digest("SHA-256", encoder.encode(password));
            const key = await crypto.subtle.importKey(
                "raw",
                keyMaterial,
                { name: "AES-GCM" },
                false,
                ["decrypt"]
            );

            const decrypted = await crypto.subtle.decrypt(
                { name: "AES-GCM", iv: iv, tagLength: 128 },
                key,
                combined
            );

            return new TextDecoder().decode(decrypted);
        }

        // Fallback (HTTP na rede local, sem WebCrypto): SHA-256 + AES-256-GCM em JS puro
        const chaveFallback = _enigmaxSha256(encoder.encode(password));
        const textoFallback = _enigmaxAesGcmDecrypt(chaveFallback, iv, data, tag);
        if (!textoFallback) { return null; }
        return new TextDecoder("utf-8", { fatal: true }).decode(textoFallback);
    } catch (e) {
        return null;
    }
}

async function continuar() {
    const input = document.getElementById("levelInput");
    const feedback = document.getElementById("feedback");
    let palavra = input.value.trim().toLowerCase();

    if (!palavra) {
        feedback.textContent = "Digite a resposta do último enigma, Sherlock! 🕵️";
        input.focus();
        return;
    }

    if (palavra.endsWith(".html")) {
        palavra = palavra.replace(".html", "");
    }

    // Easter egg: quem tenta adivinhar "resposta" cai na pegadinha
    if (palavra === "resposta") {
        window.location.href = "resposta.html";
        return;
    }

    // Homenagem: variações com os nomes da desenvolvedora caem na página de agradecimento
    var homenagem = palavra.replace(/[\s.]/g, "");
    if (/^(vanessa|klayn|molina|r)+$/.test(homenagem) && /vanessa|klayn|molina/.test(homenagem)) {
        window.location.href = "obrigada.html";
        return;
    }

    // Impedimento: a página inicial aceita qualquer resposta, exceto a última (conquista)
    if (palavra === "conquista" || palavra.replace(/\s/g, "") === "conquistasuprema") {
        window.location.href = "palhacada.html";
        return;
    }

    // Resposta com acento (ex.: "Café") que, normalizada, seria a certa:
    // abre a pegadinha das regras em vez de aceitar a grafia errada.
    if (/[\u00c0-\u017f]/.test(palavra)) {
        var palavraSemAcento = palavra.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
        for (const token of vault) {
            const resAcento = await decryptPayload(palavraSemAcento, token);
            if (resAcento && resAcento.endsWith(".html")) {
                window.abrirModalRegras("Tu leu as regras né?", null, true, "Tá 🤦🏻‍♀️");
                return;
            }
        }
    }

    feedback.textContent = "Validando...";

    try {
        for (const token of vault) {
            const result = await decryptPayload(palavra, token);
            if (result && result.endsWith(".html")) {
                feedback.textContent = "";
                try { sessionStorage.setItem('nivel_atual', result); } catch (e) {}
                window.location.href = result;
                return;
            }
        }

        // Contador de erros: após 10 tentativas erradas (sem acento/resposta certa) → modal de pegadinha
        var novosErros = 0;
        var chaveErr = "erros_nivel_" + (location.pathname.split("/").pop() || "index.html");
        var abriuErr = false;
        try {
            var errosAtuais = parseInt(sessionStorage.getItem(chaveErr) || "0", 10);
            novosErros = errosAtuais + 1;
            sessionStorage.setItem(chaveErr, String(novosErros));
            abriuErr = sessionStorage.getItem(chaveErr + "_misericordia") === "1";
            if (novosErros > 10 && !abriuErr) { sessionStorage.setItem(chaveErr + "_misericordia", "1"); }
        } catch (e) { novosErros = 1; }

        if (novosErros > 10 && !abriuErr) {
            window.abrirModalRegras("Misericórdia!", "Ta testando o dicionário inteiro?", true, "agora vai! 💜");
            return;
        }

        // Erro de grafia / resposta errada: modal pegadinha com dica de letra
        window.abrarModalRegras("É... Quase lá...", "Tem alguma letra fora do lugar?", true, "🤔🧐");
        return;
    } catch (err) {
        feedback.textContent = "Erro ao validar resposta.";
    }
}

document.addEventListener("DOMContentLoaded", () => {
    const btnIniciar = document.getElementById("btn-iniciar");
    if (btnIniciar) {
        btnIniciar.addEventListener("click", () => {
            try { sessionStorage.setItem("nivel_atual", "nivel1.html"); } catch (e) {}
            window.location.href = "nivel1.html";
        });
    }
    const btnContinue = document.getElementById("btn-continue");
    if (btnContinue) {
        btnContinue.addEventListener("click", continuar);
    }
    const input = document.getElementById("levelInput");
    if (input) {
        input.addEventListener("keypress", (e) => {
            if (e.key === "Enter") continuar();
        });
    }
});
