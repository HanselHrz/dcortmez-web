export function numero(value?:string){
  const digits=value?.trim().replace(/^\+/,"").replace(/[ ()-]/g,"")
  return digits && /^[1-9]\d{7,14}$/.test(digits) ? digits : undefined
}

export function facebook(value?:string){
  if(!value)return
  try{
    const url=new URL(value)
    if(url.protocol!=="https:" || !["www.facebook.com","facebook.com","m.facebook.com"].includes(url.host)
      || url.username || url.password)return
    if(url.pathname==="/profile.php" && /^\d+$/.test(url.searchParams.get("id")??""))
      return "https://www.facebook.com/profile.php?id="+url.searchParams.get("id")
    if(/^\/[a-z\d.\-]+\/?$/i.test(url.pathname) && !/\.php\/?$/i.test(url.pathname))
      return "https://www.facebook.com"+url.pathname
  }catch{return}
}

export function correo(value?:string){
  const email=value?.trim()
  return email && /^[\w.+-]+@[\w.-]+\.[a-z]{2,}$/i.test(email) ? email : undefined
}
