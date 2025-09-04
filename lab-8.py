import time

def bbs(p, q, n):
    # Генерация ПСП по алгоритму BBS
    seed = (p * q) % 2**32
    result = []
    for _ in range(n):
        seed = (seed * seed) % (p * q)
        bit = seed % 2
        result.append(bit)
    return result

def ksa(key):
    key_length = len(key)
    S = list(range(256))
    j = 0
    for i in range(256):
        j = (j + S[i] + key[i % key_length]) % 256
        S[i], S[j] = S[j], S[i]
    return S

def prga(S, n):
    i = 0
    j = 0
    key_stream = []
    for _ in range(n):
        i = (i + 1) % 256
        j = (j + S[i]) % 256
        S[i], S[j] = S[j], S[i]
        key_stream.append(S[(S[i] + S[j]) % 256])
    return key_stream

def rc4(key, n):
    S = ksa(key)
    return prga(S, n)

# Параметры для алгоритма BBS
p = 1234567891
q = 987654321
n_bbs = 512

# Параметры для алгоритма RC4
key_rc4 = [15, 14, 13, 12, 11, 10]
n_rc4 = 6

# Измерение времени выполнения операции генерации ПСП по алгоритму BBS
start_bbs = time.time()
bbs_sequence = bbs(p, q, n_bbs)
end_bbs = time.time()
print("ПСП, сгенерированная по алгоритму BBS:", bbs_sequence)
print("Время выполнения операции генерации ПСП по алгоритму BBS:", end_bbs - start_bbs, "сек")

# Измерение времени выполнения операции генерации ПСП по алгоритму RC4
start_rc4 = time.time()
rc4_sequence = rc4(key_rc4, n_rc4)
end_rc4 = time.time()
print("Псевдослучайная последовательность, сгенерированная по алгоритму RC4:", rc4_sequence)
print("Время выполнения операции генерации ПСП по алгоритму RC4:", end_rc4 - start_rc4, "сек")
