const formateCpf = (cpf) => {
  if (cpf.length == 14)
    cpf = cpf.replace(".", "").replace(".", "").replace("-", "")
  return cpf.split("").map((val) => parseInt(val))
}

const findKey = (cpf, lgth, size) => {
  let cpfSliced = [...cpf]
  cpfSliced = cpfSliced.splice(0, cpf.length - size)

  const soma = cpfSliced.reduce((acc, val) => {
    return acc + val * lgth--
  }, 0)

  const resto = soma % 11
  return 11 - resto > 9 ? 0 : 11 - resto
}

const validateCpf = (cpf) => {
  cpf = formateCpf(cpf)

  const key1 = findKey(cpf, 10, 2)
  if (cpf[9] !== key1) return false

  const key2 = findKey(cpf, 11, 1)
  if (cpf[10] !== key2) return false

  return true
}

const getPrefixo = (cpf) => {
  const cpfs = []
  for (let i = 0; i < 1000; i++) {
    const prefix = i < 10 ? `00${i}` : i < 100 ? `0${i}` : `${i}`
    cpfs.push(cpf.replace("???", prefix))
  }
  return cpfs
}

const getSufixo = (cpf) => {
  const cpfs = []
  for (let i = 0; i < 100; i++) {
    const sufix = i < 10 ? `0${i}` : `${i}`
    cpfs.push(cpf.replace("-??", `-${sufix}`))
  }
  return cpfs
}

const getCpfs = (cpf, max, rplc) => {
  if (max != 100 && max != 1000) return
  const cpfs = []
  let fix = ""
  for (let i = 0; i < max; i++) {
    if (max == 1000) fix = i < 10 ? `00${i}` : i < 100 ? `0${i}` : i
    if (max == 100) fix = i < 10 ? `0${i}` : i

    cpfs.push(cpf.replace(rplc, max == 100 ? `-${fix}` : `${fix}`))
  }
  return cpfs
}

(() => {
  const cpf = "???.738.510-??"
  const cpfsValidos = getSufixo(cpf).map(cpf => getPrefixo(cpf).filter(cpf => validateCpf(cpf)))
  // Sem os últimos dígitos teremos cerca de 1000 CPFs válidos
  console.log(cpfsValidos)

  const cpf2 = "???.738.510-46"
  const cpfsValidos2 = getPrefixo(cpf2).filter(cpf => validateCpf(cpf))
  // Com os últimos dígitos teremos cerca de 8 CPFs válidos
  console.log(cpfsValidos2)
})()
