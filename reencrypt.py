"""Re-encrypt modified atom.js with correct IV for main.node compatibility."""
from Crypto.Cipher import AES
from Crypto.Util.Padding import pad
import base64, sys

KEY = bytes.fromhex('0d8e841eb83ac8106208f45770bc39b9d8b8ab60b2fb4613284fb497b68b0c6a')
ORIG_IV = bytes.fromhex('47a91ac73cfaa5af60e1e1d54301e848')
ORIG_SEED = 0x5b

def encrypt(input_file, output_file):
    with open(input_file, 'rb') as f:
        plaintext = f.read()
    
    padded = pad(plaintext, AES.block_size)
    cipher = AES.new(KEY, AES.MODE_CBC, iv=ORIG_IV)
    encrypted = cipher.encrypt(padded)
    
    new_len = len(encrypted) + 1
    trailing = (new_len % 256) ^ ORIG_SEED
    final = encrypted + bytes([trailing])
    encoded = base64.b64encode(final).decode('ascii')
    
    with open(output_file, 'w') as f:
        f.write(encoded)
    
    # Verify
    decoded = base64.b64decode(encoded)
    verify_cipher = AES.new(KEY, AES.MODE_CBC, iv=ORIG_IV)
    verify_pt = verify_cipher.decrypt(decoded[:-1])
    pad_byte = verify_pt[-1]
    if 0 < pad_byte <= 16:
        verify_pt = verify_pt[:-pad_byte]
    assert verify_pt == plaintext, 'Round-trip verification FAILED'
    print(f'OK: {len(plaintext)} bytes -> {len(encoded)} chars Base64')

if __name__ == '__main__':
    encrypt(sys.argv[1], sys.argv[2])
