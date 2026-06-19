import { Queue, Worker, QueueEvents } from 'bullmq'
import { env } from '../config/env'
import { parseResumeWorker } from '../workers/resume-parser.worker'
import { matchJdWorker } from '../workers/jd-matcher.worker'
import { questionGenWorker } from '../workers/question-gen.worker'
import { evaluatorWorker } from '../workers/evaluator.worker'
import { retentionWorker } from '../workers/retention.worker'

const connection = { url: env.REDIS_URL }

export const queues = {
  resumeParser: new Queue('resume-parser', { connection }),
  jdMatcher: new Queue('jd-matcher', { connection }),
  questionGen: new Queue('question-gen', { connection }),
  evaluator: new Queue('evaluator', { connection }),
  retention: new Queue('retention', { connection }),

  async init() {
    // Start workers
    const workers = [
      new Worker('resume-parser', parseResumeWorker, { connection }),
      new Worker('jd-matcher', matchJdWorker, { connection }),
      new Worker('question-gen', questionGenWorker, { connection }),
      new Worker('evaluator', evaluatorWorker, { connection }),
      new Worker('retention', retentionWorker, { connection })
    ]

    workers.forEach((worker) => {
      worker.on('failed', (job, err) => {
        console.error(`Worker ${worker.name} failed job ${job?.id}: ${err.message}`)
      })
    })
  }
}
