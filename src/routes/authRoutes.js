import express from "express"
import { supabase } from "../lib/supabase.ts"
import bcrypt from "bcrypt"

const router = express.Router()

router.post("/register", async (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) return res.send({ success: "false", message: "data is not sent." })
  const hashedPassword = await bcrypt.hash(password, 10);
  console.log(username, hashedPassword)
  const { data, error: registerError } = await supabase
    .from("users")
    .insert({
      username: username,
      password: password
    })
    .select().single()
  console.log(data);
  if (registerError) {
    console.log("Error registering data")
    return res.json({
      success:false,
      message: "There is a user with the same login id."
    })
  }
  return res.json({
    success: true,
    data: {
      userName: username
    }
  })
})

router.post("/notice-register", async (req, res) => {
  const { title, content } = req.body;
  try{
  if ( !title.trim() || !content.trim() ) return res.json({
    success: false,
    message: "Empty data"
  })

  const { data: insertData, error:insertError } = await supabase
  .from("THNK_NOTICE")
  .insert({
    content: content,
    title: title,
    ins_user_id: "admin",
    r_ref: 0,
    writer_id: "admin"
  })
  .select()
  .single()

  if (insertError) throw insertError

  const generatedId = insertData.idx

  const { error: updateError } = await supabase
  .from("THNK_NOTICE")
  .update({ r_ref: generatedId })
  .eq("idx", generatedId)

  if (updateError) throw updateError  
   
  return res.json({
    success: true,
    message: "Notice success"
  })

} catch(e) {
  console.log(e)
  return res.json({
    success: false,
    message: e.message
  })
}
})


router.get('/fetchdata', async (req, res) => {
  try{
  const { data: fetchData, error: fetchError } = await supabase
  .from("THNK_NOTICE")
  .select(`*, THNK_NOTICE_COMMENT(*)`).order("ins_date",{ascending:false})

  if (fetchError) throw fetchError
  return res.send({
    success: true,
    data: fetchData
  })
  } catch(e) {
    return res.json({
      success: false,
      message: e.message
    })
  }
})

router.post('/notice-comment', async (req, res) => {
  const { idx, comment } = req.body;
  
  try{
  const { data: commentData, error: commentError } = await supabase
  .from("THNK_NOTICE_COMMENT")
  .insert({
    board_code: "comment",
    board_idx: idx,
    content: comment,
    writer_id: "test_user"
  }).select().limit(1).single()

  if (commentError) throw commentError
  
  return res.json({
    success:true, 
    data: commentData
  })

  
} catch(error) {
  console.log(error)
  return res.json({
    success:false,
    message: error.message
  })
}
})
export default router;