def dividir_cuenta(total_en_centimos, personas):
    parte = round(total_en_centimos / personas)
    return [parte] * personas
