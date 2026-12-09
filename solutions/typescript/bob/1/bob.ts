export function hey(message: string): string {

  if (message.trim() === '')
  {return "Fine. Be that way!"}

  if (message.trim().at(-1) === "?")
  {if (message.at(-1) === "?" && message === message.toUpperCase() && /[a-zA-Z]/.test(message)) {
    return "Calm down, I know what I'm doing!"
  }
  else
  {return "Sure."}
  };

  if (message === message.toUpperCase() && message.trim() !== '' && /[a-zA-Z]/.test(message))
  {return "Whoa, chill out!"};

  return "Whatever."
}
