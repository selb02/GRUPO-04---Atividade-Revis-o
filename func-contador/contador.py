#ex1
def contator(text: str) -> dict:
    dicionario = {}
    lista = text.lower().split()
    for palavra in lista:
        dicionario[palavra] = lista.count(palavra)
    return dicionario

print(contator("Esse exercício é um exercício fácil ou difícil"))
