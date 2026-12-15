def dividir_cuenta(total_en_centimos, personas):
    base, resto = divmod(total_en_centimos, personas)
    return [base + 1 if i < resto else base for i in range(personas)]
