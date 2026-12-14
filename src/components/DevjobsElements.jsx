
function DevjobsElements(props) {

  const service = !props.service ? 'github' : props.service;
  const user = !props.user ? 'ooleon' : props.user;
  const size = !props.size ? '41px' : props.size;
  const customURL = (service, user, size) => {
    var url = `https://unavatar.io/${service}/${user}`

    return url;
  };

  const url = customURL(service, user)
  const textsize = size + 'px'
  const myStyle = { width: textsize, height: textsize, borderRadius: '9999px' }


  return (
    <>
    
      <img
        id="avatarImg"
        className="avatar"
        src={url}
        alt="Avatar de {user}"
        style={myStyle}
      />

    </>
  )
}

export default DevjobsElements
